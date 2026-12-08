import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AccountStatus, AppointmentStatus, UserRole } from '../constants/enums';
import { notifyUser, recordAudit } from '../integrations/notificationService';
import { Appointment, Branch, Customer, IUser, TimeSlot, User, Vehicle } from '../models';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/errors';

function signTokens(user: IUser) {
  const accessToken = jwt.sign(
    { sub: String(user._id), email: user.email, role: user.role },
    env.jwtAccessSecret,
    { expiresIn: env.jwtAccessExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  const refreshToken = jwt.sign(
    { sub: String(user._id), jti: crypto.randomUUID() },
    env.jwtRefreshSecret,
    { expiresIn: env.jwtRefreshExpiresIn as jwt.SignOptions['expiresIn'] }
  );
  return { accessToken, refreshToken };
}

export async function registerCustomer(input: { fullName: string; email: string; phone?: string; password: string; city?: string }) {
  if (await User.findOne({ email: input.email.toLowerCase().trim() })) {
    throw new ConflictError('An account with this email already exists');
  }
  const user = await User.create({
    fullName: input.fullName.trim(),
    email: input.email.toLowerCase().trim(),
    phone: input.phone,
    passwordHash: await bcrypt.hash(input.password, 10),
    role: UserRole.CUSTOMER,
    status: AccountStatus.ACTIVE,
  });
  await Customer.create({ userId: user._id, city: input.city || 'Hyderabad' });
  const tokens = signTokens(user);
  user.refreshTokens = [tokens.refreshToken];
  await user.save();
  await notifyUser({ userId: String(user._id), title: 'Welcome to AUTOCARE PRO', message: 'Register your vehicle and book service slots anytime.', type: 'REGISTRATION' });
  return { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } };
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new UnauthorizedError('Invalid email or password');
  if (user.status !== AccountStatus.ACTIVE) throw new ForbiddenError('Account suspended');
  const tokens = signTokens(user);
  user.refreshTokens = [...user.refreshTokens.slice(-4), tokens.refreshToken];
  await user.save();
  await recordAudit({ actorId: String(user._id), actorRole: user.role, action: 'USER_LOGIN', entityType: 'User', entityId: String(user._id) });
  return { accessToken: tokens.accessToken, refreshToken: tokens.refreshToken, user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role, branchId: user.branchId } };
}

export async function refresh(refreshToken: string) {
  try {
    const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret) as { sub: string };
    const user = await User.findById(decoded.sub);
    if (!user || !user.refreshTokens.includes(refreshToken)) throw new UnauthorizedError('Invalid refresh token');
    const next = signTokens(user);
    user.refreshTokens = [...user.refreshTokens.filter((t) => t !== refreshToken).slice(-4), next.refreshToken];
    await user.save();
    return { accessToken: next.accessToken, refreshToken: next.refreshToken, user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } };
  } catch {
    throw new UnauthorizedError('Expired refresh token');
  }
}

export async function registerVehicle(customerId: string, input: {
  registrationNumber: string;
  brand: string;
  modelName: string;
  manufacturingYear: number;
  fuelType: string;
  transmission: string;
  color?: string;
  vinNumber?: string;
  engineNumber?: string;
  odometerKm?: number;
}) {
  const regNo = input.registrationNumber.toUpperCase().trim();
  if (await Vehicle.findOne({ registrationNumber: regNo })) {
    throw new ConflictError(`Vehicle ${regNo} is already registered`);
  }
  return Vehicle.create({
    customerId,
    registrationNumber: regNo,
    brand: input.brand,
    modelName: input.modelName,
    manufacturingYear: input.manufacturingYear,
    fuelType: input.fuelType,
    transmission: input.transmission,
    color: input.color || 'Silver',
    vinNumber: input.vinNumber || `VIN${Date.now().toString().slice(-10)}`,
    engineNumber: input.engineNumber || `ENG${Date.now().toString().slice(-8)}`,
    odometerKm: input.odometerKm || 12000,
    insuranceExpiry: new Date(Date.now() + 240 * 86400 * 1000),
    pucExpiry: new Date(Date.now() + 180 * 86400 * 1000),
  });
}

export async function bookAppointment(customerId: string, input: {
  vehicleId: string;
  branchId: string;
  servicePackageId: string;
  slotDate: string;
  slotTime: string;
  problemDescription?: string;
}) {
  const vehicle = await Vehicle.findById(input.vehicleId);
  if (!vehicle) throw new NotFoundError('Vehicle not found');
  if (String(vehicle.customerId) !== customerId) throw new ForbiddenError('Cannot book for another customer vehicle');

  // Prevent duplicate active booking for the same vehicle in the same slot
  const dupVehicle = await Appointment.findOne({
    vehicleId: input.vehicleId,
    slotDate: input.slotDate,
    slotTime: input.slotTime,
    status: { $in: [AppointmentStatus.BOOKED, AppointmentStatus.CHECKED_IN] },
  });
  if (dupVehicle) {
    throw new ConflictError('Double booking prevented: this vehicle already has an appointment for this slot');
  }

  const branch = await Branch.findById(input.branchId);
  if (!branch || !branch.isActive) throw new BadRequestError('Selected service branch is inactive');

  let slot = await TimeSlot.findOne({ branchId: input.branchId, slotDate: input.slotDate, slotTime: input.slotTime });
  if (!slot) {
    slot = await TimeSlot.create({ branchId: input.branchId, slotDate: input.slotDate, slotTime: input.slotTime, maxCapacity: branch.baysCapacityPerSlot, bookedCount: 0 });
  }
  if (slot.bookedCount >= slot.maxCapacity) {
    throw new ConflictError('All service bays for this branch time slot are full');
  }
  slot.bookedCount += 1;
  await slot.save();

  const appt = await Appointment.create({
    appointmentNumber: `APT-${Date.now().toString().slice(-6)}`,
    customerId,
    vehicleId: input.vehicleId,
    branchId: input.branchId,
    servicePackageId: input.servicePackageId,
    slotDate: input.slotDate,
    slotTime: input.slotTime,
    problemDescription: input.problemDescription || 'Periodic maintenance check',
  });

  await notifyUser({
    userId: customerId,
    title: 'Appointment Confirmed',
    message: `Booking ${appt.appointmentNumber} reserved for ${input.slotDate} at ${input.slotTime}`,
    type: 'APPOINTMENT_CONFIRMED',
    referenceId: String(appt._id),
  });
  await recordAudit({ actorId: customerId, actorRole: UserRole.CUSTOMER, action: 'APPOINTMENT_BOOKED', entityType: 'Appointment', entityId: String(appt._id), details: appt.appointmentNumber });
  return appt;
}
