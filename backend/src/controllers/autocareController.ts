import { NextFunction, Request, Response } from 'express';
import { UserRole } from '../constants/enums';
import * as authVehService from '../services/authVehicleService';
import * as jobService from '../services/jobEstimateInventoryService';
import {
  Appointment,
  AuditLog,
  Branch,
  Inventory,
  InventoryTransaction,
  Invoice,
  JobCard,
  JobTask,
  Notification,
  Payment,
  PurchaseOrder,
  Review,
  ServiceCategory,
  ServiceCenter,
  ServiceEstimate,
  ServicePackage,
  SparePart,
  SupportTicket,
  User,
  Vehicle,
  Warranty,
} from '../models';

export async function register(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await authVehService.registerCustomer(req.body) }); } catch (e) { next(e); }
}
export async function login(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await authVehService.login(req.body.email, req.body.password) }); } catch (e) { next(e); }
}
export async function refresh(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await authVehService.refresh(req.body.refreshToken) }); } catch (e) { next(e); }
}

export async function getCatalog(_req: Request, res: Response, next: NextFunction) {
  try {
    const [categories, packages, branches, centers, mechanics] = await Promise.all([
      ServiceCategory.find().lean(),
      ServicePackage.find({ isActive: true }).populate('categoryId', 'name slug').lean(),
      Branch.find({ isActive: true }).lean(),
      ServiceCenter.find().lean(),
      User.find({ role: UserRole.MECHANIC }).select('fullName email branchId').lean(),
    ]);
    res.json({ success: true, data: { categories, packages, branches, centers, mechanics } });
  } catch (e) { next(e); }
}

export async function listMyVehicles(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = req.user!.role === UserRole.CUSTOMER ? { customerId: req.user!.id } : {};
    res.json({ success: true, data: await Vehicle.find(filter).sort({ createdAt: -1 }).lean() });
  } catch (e) { next(e); }
}

export async function addVehicle(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await authVehService.registerVehicle(req.user!.id, req.body) }); } catch (e) { next(e); }
}

export async function createAppointment(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await authVehService.bookAppointment(req.user!.id, req.body) }); } catch (e) { next(e); }
}

export async function listAppointments(req: Request, res: Response, next: NextFunction) {
  try {
    const filter: Record<string, unknown> = {};
    if (req.user!.role === UserRole.CUSTOMER) filter.customerId = req.user!.id;
    else if (req.user!.branchId && req.user!.role !== UserRole.SUPER_ADMIN) filter.branchId = req.user!.branchId;
    const data = await Appointment.find(filter)
      .populate('vehicleId', 'registrationNumber brand modelName fuelType')
      .populate('servicePackageId', 'name estimatedPrice')
      .populate('branchId', 'name city')
      .populate('customerId', 'fullName phone')
      .sort({ createdAt: -1 }).lean();
    res.json({ success: true, data });
  } catch (e) { next(e); }
}

export async function listJobCards(req: Request, res: Response, next: NextFunction) {
  try {
    const filter: Record<string, unknown> = {};
    if (req.user!.role === UserRole.CUSTOMER) filter.customerId = req.user!.id;
    else if (req.user!.role === UserRole.MECHANIC) filter.mechanicId = req.user!.id;
    else if (req.user!.branchId && req.user!.role !== UserRole.SUPER_ADMIN) filter.branchId = req.user!.branchId;
    const jobs = await JobCard.find(filter)
      .populate('vehicleId', 'registrationNumber brand modelName odometerKm')
      .populate('customerId', 'fullName phone')
      .populate('branchId', 'name city')
      .populate('mechanicId', 'fullName')
      .sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: jobs });
  } catch (e) { next(e); }
}

export async function createJobCard(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await jobService.checkInAndCreateJobCard(req.user!.id, req.body) }); } catch (e) { next(e); }
}

export async function createEstimate(req: Request, res: Response, next: NextFunction) {
  try { res.status(201).json({ success: true, data: await jobService.createEstimate(req.user!.id, req.body) }); } catch (e) { next(e); }
}

export async function listEstimates(req: Request, res: Response, next: NextFunction) {
  try {
    const estimates = await ServiceEstimate.find()
      .populate({ path: 'jobCardId', populate: [{ path: 'vehicleId', select: 'registrationNumber brand modelName' }, { path: 'customerId', select: 'fullName' }] })
      .sort({ createdAt: -1 }).lean();
    const filtered = req.user!.role === UserRole.CUSTOMER
      ? estimates.filter((e) => String((e.jobCardId as { customerId?: { _id?: unknown } })?.customerId?._id) === req.user!.id)
      : estimates;
    res.json({ success: true, data: filtered });
  } catch (e) { next(e); }
}

export async function decideEstimate(req: Request, res: Response, next: NextFunction) {
  try {
    res.json({ success: true, data: await jobService.approveOrRejectEstimate(req.user!.id, String(req.params.id), req.body.decision, req.body.remarks, req.body.mechanicId) });
  } catch (e) { next(e); }
}

export async function listMechanicTasks(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = req.user!.role === UserRole.MECHANIC ? { assignedMechanicId: req.user!.id } : {};
    const tasks = await JobTask.find(filter)
      .populate({ path: 'jobCardId', populate: [{ path: 'vehicleId', select: 'registrationNumber brand modelName' }, { path: 'branchId', select: 'name' }] })
      .sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: tasks });
  } catch (e) { next(e); }
}

export async function updateMechanicTask(req: Request, res: Response, next: NextFunction) {
  try {
    res.json({ success: true, data: await jobService.mechanicCompleteTaskAndUsePart(req.user!.id, req.user!.role, String(req.params.id), req.body) });
  } catch (e) { next(e); }
}

export async function listSparePartsInventory(_req: Request, res: Response, next: NextFunction) {
  try {
    const [inventory, parts, transactions, purchaseOrders] = await Promise.all([
      Inventory.find().populate('partId').populate('branchId', 'name city').lean(),
      SparePart.find().lean(),
      InventoryTransaction.find().populate('partId', 'partNumber name').sort({ createdAt: -1 }).limit(20).lean(),
      PurchaseOrder.find().populate('partId', 'name').populate('supplierId', 'name').sort({ createdAt: -1 }).limit(15).lean(),
    ]);
    res.json({ success: true, data: { inventory, parts, transactions, purchaseOrders } });
  } catch (e) { next(e); }
}

export async function listInvoicesAndPayments(req: Request, res: Response, next: NextFunction) {
  try {
    const filter = req.user!.role === UserRole.CUSTOMER ? { customerId: req.user!.id } : {};
    const [invoices, payments, warranties] = await Promise.all([
      Invoice.find(filter).populate('jobCardId', 'jobCardNumber').populate('customerId', 'fullName').sort({ createdAt: -1 }).lean(),
      Payment.find(filter).sort({ createdAt: -1 }).lean(),
      Warranty.find(filter).populate('vehicleId', 'registrationNumber brand modelName').sort({ createdAt: -1 }).lean(),
    ]);
    res.json({ success: true, data: { invoices, payments, warranties } });
  } catch (e) { next(e); }
}

export async function verifyPayment(req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await jobService.verifyInvoicePayment(req.user!.id, req.body.paymentId, req.body.simulateFailure) }); } catch (e) { next(e); }
}

export async function submitReview(req: Request, res: Response, next: NextFunction) {
  try {
    const rev = await Review.create({ ...req.body, customerId: req.user!.id });
    res.status(201).json({ success: true, data: rev });
  } catch (e) { next(e); }
}

export async function supportTickets(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.method === 'POST') {
      const t = await SupportTicket.create({ ticketNumber: `AC-TKT-${Date.now().toString().slice(-6)}`, customerId: req.user!.id, ...req.body });
      res.status(201).json({ success: true, data: t });
      return;
    }
    const filter = req.user!.role === UserRole.CUSTOMER ? { customerId: req.user!.id } : {};
    res.json({ success: true, data: await SupportTicket.find(filter).sort({ createdAt: -1 }).lean() });
  } catch (e) { next(e); }
}

export async function adminAnalytics(_req: Request, res: Response, next: NextFunction) {
  try { res.json({ success: true, data: await jobService.getAdminAnalytics() }); } catch (e) { next(e); }
}

export async function adminUsersAndAudit(_req: Request, res: Response, next: NextFunction) {
  try {
    const [users, auditLogs, centers] = await Promise.all([
      User.find().select('-passwordHash -refreshTokens').populate('branchId', 'name city').sort({ createdAt: -1 }).lean(),
      AuditLog.find().sort({ createdAt: -1 }).limit(30).lean(),
      ServiceCenter.find().lean(),
    ]);
    res.json({ success: true, data: { users, auditLogs, centers } });
  } catch (e) { next(e); }
}

export async function toggleCenterStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const sc = await ServiceCenter.findByIdAndUpdate(String(req.params.id), { isActive: req.body.isActive }, { new: true });
    res.json({ success: true, data: sc });
  } catch (e) { next(e); }
}

export async function notifications(req: Request, res: Response, next: NextFunction) {
  try {
    if (req.method === 'POST') {
      await Notification.updateMany({ userId: req.user!.id, isRead: false }, { isRead: true });
      res.json({ success: true });
      return;
    }
    res.json({ success: true, data: await Notification.find({ userId: req.user!.id }).sort({ createdAt: -1 }).limit(25).lean() });
  } catch (e) { next(e); }
}
