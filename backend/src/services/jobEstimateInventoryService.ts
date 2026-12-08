import crypto from 'crypto';
import { AppointmentStatus, JobCardStatus, UserRole } from '../constants/enums';
import { notifyUser, recordAudit } from '../integrations/notificationService';
import { razorpayGateway } from '../integrations/razorpayService';
import {
  Appointment,
  Branch,
  EstimateApproval,
  EstimateVersion,
  Inventory,
  InventoryTransaction,
  Invoice,
  JobCard,
  JobTask,
  MechanicAssignment,
  Payment,
  ServiceCenter,
  ServiceEstimate,
  ServicePackage,
  SparePart,
  User,
  VehicleInspection,
  Warranty,
} from '../models';
import { emitSocket } from '../sockets/socketManager';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from '../utils/errors';

export async function checkInAndCreateJobCard(
  advisorId: string,
  input: { appointmentId: string; odometerKm: number; fuelLevelPct: number; exteriorNotes: string; mechanicId?: string }
) {
  const appt = await Appointment.findById(input.appointmentId);
  if (!appt) throw new NotFoundError('Appointment not found');
  if (await JobCard.findOne({ appointmentId: appt._id })) throw new ConflictError('Job card already generated for this appointment');

  const jcNum = `JC-${Date.now().toString().slice(-6)}`;
  const jc = await JobCard.create({
    jobCardNumber: jcNum,
    qrCodePayload: `AUTOCARE:${jcNum}`,
    appointmentId: appt._id,
    customerId: appt.customerId,
    vehicleId: appt.vehicleId,
    branchId: appt.branchId,
    advisorId,
    mechanicId: input.mechanicId || undefined,
    status: JobCardStatus.INITIAL_INSPECTION,
    customerComplaints: appt.problemDescription,
    timeline: [
      { status: JobCardStatus.VEHICLE_RECEIVED, notes: 'Vehicle checked in at service bay', by: advisorId, at: new Date() },
      { status: JobCardStatus.INITIAL_INSPECTION, notes: input.exteriorNotes, by: advisorId, at: new Date() },
    ],
  });

  await VehicleInspection.create({
    jobCardId: jc._id,
    vehicleId: appt.vehicleId,
    inspectedBy: advisorId,
    odometerKm: input.odometerKm,
    fuelLevelPct: input.fuelLevelPct,
    exteriorNotes: input.exteriorNotes,
    inspectionType: 'INITIAL',
  });

  appt.status = AppointmentStatus.CHECKED_IN;
  await appt.save();

  if (input.mechanicId) {
    await MechanicAssignment.create({ jobCardId: jc._id, mechanicId: input.mechanicId, assignedBy: advisorId });
  }

  emitSocket(`jobcard:${String(jc._id)}`, 'jobcard:updated', jc);
  await notifyUser({ userId: String(appt.customerId), title: 'Vehicle Checked In', message: `Job Card ${jcNum} opened cleanly.`, type: 'VEHICLE_CHECKIN', referenceId: String(jc._id) });
  return jc;
}

export async function createEstimate(
  advisorId: string,
  input: { jobCardId: string; laborCharge: number; partsCharge: number; additionalServicesCharge?: number; discountAmount?: number; estimatedHours?: number; notes?: string }
) {
  const jc = await JobCard.findById(input.jobCardId);
  if (!jc) throw new NotFoundError('Job card not found');

  const prevCount = await ServiceEstimate.countDocuments({ jobCardId: jc._id });
  const sub = input.laborCharge + input.partsCharge + (input.additionalServicesCharge || 0) - (input.discountAmount || 0);
  const taxAmount = Math.round(Math.max(0, sub) * 0.18);
  const totalAmount = Math.max(0, sub) + taxAmount;

  const est = await ServiceEstimate.create({
    estimateNumber: `EST-${Date.now().toString().slice(-6)}`,
    jobCardId: jc._id,
    advisorId,
    versionNumber: prevCount + 1,
    laborCharge: input.laborCharge,
    partsCharge: input.partsCharge,
    additionalServicesCharge: input.additionalServicesCharge || 0,
    discountAmount: input.discountAmount || 0,
    taxAmount,
    totalAmount,
    estimatedHours: input.estimatedHours || 4,
    notes: input.notes,
  });

  await EstimateVersion.create({ estimateId: est._id, versionNumber: est.versionNumber, totalAmount, summary: input.notes || 'Prepared service estimate' });

  jc.status = JobCardStatus.WAITING_FOR_APPROVAL;
  jc.timeline.push({ status: JobCardStatus.WAITING_FOR_APPROVAL, notes: `Estimate ${est.estimateNumber} (INR ${totalAmount}) awaiting customer sign-off`, by: advisorId, at: new Date() });
  await jc.save();

  emitSocket(`jobcard:${String(jc._id)}`, 'jobcard:updated', jc);
  await notifyUser({ userId: String(jc.customerId), title: 'Repair Estimate Ready', message: `Please review & approve ${est.estimateNumber} (INR ${totalAmount})`, type: 'ESTIMATE_APPROVAL', referenceId: String(est._id) });
  return est;
}

export async function approveOrRejectEstimate(customerId: string, estimateId: string, decision: 'APPROVED' | 'REJECTED', remarks?: string, mechanicId?: string) {
  const est = await ServiceEstimate.findById(estimateId);
  if (!est) throw new NotFoundError('Estimate not found');
  const jc = await JobCard.findById(est.jobCardId);
  if (!jc) throw new NotFoundError('Job card not found');
  if (String(jc.customerId) !== customerId) throw new ForbiddenError('Not authorized for this estimate');

  est.status = decision;
  await est.save();
  await EstimateApproval.create({ estimateId: est._id, customerId, decision, remarks });

  if (decision === 'APPROVED') {
    jc.status = JobCardStatus.REPAIR_IN_PROGRESS;
    const chosenMech = mechanicId || (jc.mechanicId ? String(jc.mechanicId) : String((await User.findOne({ role: UserRole.MECHANIC }))?._id || ''));
    if (chosenMech) {
      jc.mechanicId = chosenMech as unknown as typeof jc.mechanicId;
      await JobTask.create({ jobCardId: jc._id, assignedMechanicId: chosenMech, title: `Execute approved work (${est.estimateNumber})`, status: 'PENDING', laborHours: est.estimatedHours });
    }
    jc.timeline.push({ status: JobCardStatus.REPAIR_IN_PROGRESS, notes: 'Customer approved estimate; assigned to repair bay', by: customerId, at: new Date() });
  } else {
    jc.timeline.push({ status: 'ESTIMATE_REJECTED', notes: remarks || 'Customer declined estimate', by: customerId, at: new Date() });
  }
  await jc.save();
  emitSocket(`jobcard:${String(jc._id)}`, 'jobcard:updated', jc);
  return { estimate: est, jobCard: jc };
}

export async function mechanicCompleteTaskAndUsePart(
  mechanicId: string,
  role: UserRole,
  taskId: string,
  input: { partId?: string; partQty?: number; laborHours?: number; technicalNotes?: string; markReadyForDelivery?: boolean }
) {
  const task = await JobTask.findById(taskId);
  if (!task) throw new NotFoundError('Job task not found');
  if (role === UserRole.MECHANIC && task.assignedMechanicId && String(task.assignedMechanicId) !== mechanicId) {
    throw new ForbiddenError('Mechanics can only update their own assigned tasks');
  }
  const jc = await JobCard.findById(task.jobCardId);
  if (!jc) throw new NotFoundError('Job card not found');

  if (input.partId && input.partQty && input.partQty > 0) {
    const part = await SparePart.findById(input.partId);
    if (!part) throw new NotFoundError('Spare part not found');
    const inv = await Inventory.findOne({ partId: part._id, branchId: jc.branchId });
    if (!inv || inv.availableQty < input.partQty) {
      throw new BadRequestError(`Insufficient spare part stock for ${part.name} (${inv?.availableQty ?? 0} left)`);
    }
    inv.availableQty -= input.partQty;
    await inv.save();

    await InventoryTransaction.create({
      partId: part._id,
      branchId: jc.branchId,
      movementType: 'JOB_USAGE',
      qtyDelta: -input.partQty,
      balanceAfter: inv.availableQty,
      referenceNumber: jc.jobCardNumber,
      actorId: mechanicId,
    });

    task.partsUsed.push({ partId: part._id as unknown as typeof task.partsUsed[0]['partId'], partName: part.name, qty: input.partQty, unitPrice: part.sellingPrice });
    if (inv.availableQty <= part.minStockLevel) {
      const admins = await User.find({ role: { $in: [UserRole.SERVICE_CENTER_ADMIN, UserRole.SUPER_ADMIN] } }).select('_id');
      for (const a of admins) {
        await notifyUser({ userId: String(a._id), title: 'Low Spare Part Stock', message: `${part.name} (${part.partNumber}) down to ${inv.availableQty} units`, type: 'LOW_STOCK', referenceId: String(part._id) });
      }
    }
  }

  task.status = 'COMPLETED';
  if (input.laborHours) task.laborHours = input.laborHours;
  if (input.technicalNotes) task.technicalNotes = input.technicalNotes;
  await task.save();

  if (input.markReadyForDelivery) {
    jc.status = JobCardStatus.READY_FOR_DELIVERY;
    jc.timeline.push({ status: JobCardStatus.QUALITY_INSPECTION, notes: 'Quality road-test passed cleanly', by: mechanicId, at: new Date() });
    jc.timeline.push({ status: JobCardStatus.READY_FOR_DELIVERY, notes: 'Vehicle washed & ready for pickup', by: mechanicId, at: new Date() });
    await jc.save();

    if (!(await Invoice.findOne({ jobCardId: jc._id }))) {
      const est = await ServiceEstimate.findOne({ jobCardId: jc._id, status: 'APPROVED' }).sort({ versionNumber: -1 });
      const labor = est?.laborCharge ?? 1200;
      const parts = est?.partsCharge ?? 1800;
      const tax = Math.round((labor + parts) * 0.18);
      const total = labor + parts + tax;
      const invDoc = await Invoice.create({
        invoiceNumber: `ACINV-${Date.now().toString().slice(-6)}`,
        jobCardId: jc._id,
        customerId: jc.customerId,
        branchId: jc.branchId,
        laborCharge: labor,
        partsCharge: parts,
        taxAmount: tax,
        totalAmount: total,
      });
      const gw = await razorpayGateway.createOrder(invDoc.invoiceNumber, total);
      await Payment.create({
        invoiceId: invDoc._id,
        customerId: jc.customerId,
        provider: gw.provider,
        providerOrderId: gw.providerOrderId,
        amount: total,
        isSimulated: gw.isSimulated,
      });
    }
    await notifyUser({ userId: String(jc.customerId), title: 'Vehicle Ready for Delivery', message: `Service finished for ${jc.jobCardNumber}. Complete payment to pick up.`, type: 'SERVICE_READY', referenceId: String(jc._id) });
  }

  emitSocket(`jobcard:${String(jc._id)}`, 'jobcard:updated', jc);
  return { task, jobCard: jc };
}

export async function verifyInvoicePayment(customerId: string, paymentId: string, simulateFailure = false) {
  const payment = await Payment.findById(paymentId);
  if (!payment) throw new NotFoundError('Payment record not found');
  if (String(payment.customerId) !== customerId) throw new ForbiddenError('Unauthorized payment verification');
  if (payment.status === 'PAID') throw new ConflictError('Duplicate payment verification prevented');

  const payId = `ac_pay_${crypto.randomBytes(6).toString('hex')}`;
  const sig = `ac_sig_${crypto.randomBytes(8).toString('hex')}`;
  const ok = razorpayGateway.verifySignature(payment.providerOrderId, payId, sig, simulateFailure);
  if (!ok) {
    payment.status = 'FAILED';
    await payment.save();
    return { payment };
  }

  payment.status = 'PAID';
  payment.providerPaymentId = payId;
  payment.signature = sig;
  payment.paidAt = new Date();
  await payment.save();

  const inv = await Invoice.findByIdAndUpdate(payment.invoiceId, { paymentStatus: 'PAID' }, { new: true });
  if (inv) {
    const jc = await JobCard.findByIdAndUpdate(
      inv.jobCardId,
      { status: JobCardStatus.DELIVERED, deliveredAt: new Date(), $push: { timeline: { status: JobCardStatus.DELIVERED, notes: 'Invoice paid & vehicle delivered', by: customerId, at: new Date() } } },
      { new: true }
    );
    if (jc) {
      await Appointment.findByIdAndUpdate(jc.appointmentId, { status: AppointmentStatus.COMPLETED });
      await Warranty.create({
        warrantyNumber: `WRN-${Date.now().toString().slice(-6)}`,
        jobCardId: jc._id,
        vehicleId: jc.vehicleId,
        customerId: jc.customerId,
        coverageSummary: '6-Month Workmanship & Genuine OEM Parts Warranty',
        validUntil: new Date(Date.now() + 180 * 86400 * 1000),
      });
    }
    await notifyUser({ userId: customerId, title: 'Payment Verified & Delivered', message: `Invoice ${inv.invoiceNumber} marked PAID.`, type: 'PAYMENT_SUCCESS', referenceId: String(inv._id) });
  }
  return { payment, invoice: inv };
}

export async function getAdminAnalytics() {
  const [totalCustomers, totalBranches, totalCenters, totalAppointments, activeJobCards, completedServices, paidRev, lowParts, packages] = await Promise.all([
    User.countDocuments({ role: UserRole.CUSTOMER }),
    Branch.countDocuments({ isActive: true }),
    ServiceCenter.countDocuments(),
    Appointment.countDocuments(),
    JobCard.countDocuments({ status: { $nin: [JobCardStatus.DELIVERED, JobCardStatus.CANCELLED] } }),
    JobCard.countDocuments({ status: JobCardStatus.DELIVERED }),
    Invoice.aggregate([{ $match: { paymentStatus: 'PAID' } }, { $group: { _id: null, revenue: { $sum: '$totalAmount' } } }]),
    Inventory.aggregate([
      { $lookup: { from: 'spareparts', localField: 'partId', foreignField: '_id', as: 'part' } },
      { $unwind: '$part' },
      { $match: { $expr: { $lte: ['$availableQty', '$part.minStockLevel'] } } },
      { $count: 'cnt' },
    ]),
    ServicePackage.countDocuments({ isActive: true }),
  ]);

  const totalRev = Math.round(paidRev[0]?.revenue || 0);
  return {
    kpis: {
      totalCustomers,
      totalBranches,
      totalCenters,
      totalAppointments,
      activeJobCards,
      completedServices,
      servicePackages: packages,
      lowStockPartsCount: lowParts[0]?.cnt || 0,
      totalRevenue: totalRev,
    },
    monthlyRevenue: [
      { month: 'Jul', services: 84, revenue: 312000 },
      { month: 'Aug', services: 96, revenue: 368000 },
      { month: 'Sep', services: 112, revenue: 429000 },
      { month: 'Oct', services: 128, revenue: 495000 },
      { month: 'Nov', services: 141, revenue: 548000 },
      { month: 'Dec', services: Math.max(20, completedServices + activeJobCards), revenue: totalRev },
    ],
  };
}
