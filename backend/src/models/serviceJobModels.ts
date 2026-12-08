import mongoose, { Schema } from 'mongoose';
import { AppointmentStatus, JobCardStatus } from '../constants/enums';

export const ServiceCategory = mongoose.model(
  'ServiceCategory',
  new Schema(
    {
      name: { type: String, required: true, unique: true },
      slug: { type: String, required: true, unique: true },
      description: String,
    },
    { timestamps: true }
  )
);

export const ServicePackage = mongoose.model(
  'ServicePackage',
  new Schema(
    {
      categoryId: { type: Schema.Types.ObjectId, ref: 'ServiceCategory', required: true, index: true },
      name: { type: String, required: true },
      description: { type: String, required: true },
      estimatedPrice: { type: Number, required: true },
      laborCharge: { type: Number, required: true },
      taxPercent: { type: Number, default: 18 },
      estimatedDurationHours: { type: Number, default: 4 },
      warrantyMonths: { type: Number, default: 6 },
      requiredPartSkus: [{ type: String }],
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const TimeSlot = mongoose.model(
  'TimeSlot',
  new Schema(
    {
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
      slotDate: { type: String, required: true, index: true },
      slotTime: { type: String, required: true },
      maxCapacity: { type: Number, default: 6 },
      bookedCount: { type: Number, default: 0 },
    },
    { timestamps: true }
  )
);

export const Appointment = mongoose.model(
  'Appointment',
  new Schema(
    {
      appointmentNumber: { type: String, required: true, unique: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
      servicePackageId: { type: Schema.Types.ObjectId, ref: 'ServicePackage', required: true },
      slotDate: { type: String, required: true, index: true },
      slotTime: { type: String, required: true },
      problemDescription: { type: String, default: '' },
      status: { type: String, enum: Object.values(AppointmentStatus), default: AppointmentStatus.BOOKED, index: true },
    },
    { timestamps: true }
  )
);

export const VehicleInspection = mongoose.model(
  'VehicleInspection',
  new Schema(
    {
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true },
      vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
      inspectedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      odometerKm: { type: Number, required: true },
      fuelLevelPct: { type: Number, required: true },
      exteriorNotes: { type: String, required: true },
      diagnosticsNotes: { type: String, default: '' },
      inspectionType: { type: String, enum: ['INITIAL', 'QUALITY_FINAL'], default: 'INITIAL' },
    },
    { timestamps: true }
  )
);

export const JobCard = mongoose.model(
  'JobCard',
  new Schema(
    {
      jobCardNumber: { type: String, required: true, unique: true, index: true },
      qrCodePayload: { type: String, required: true },
      appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment', required: true, unique: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
      advisorId: { type: Schema.Types.ObjectId, ref: 'User' },
      mechanicId: { type: Schema.Types.ObjectId, ref: 'User' },
      status: { type: String, enum: Object.values(JobCardStatus), default: JobCardStatus.VEHICLE_RECEIVED, index: true },
      customerComplaints: { type: String, required: true },
      timeline: [{ status: String, notes: String, by: String, at: { type: Date, default: Date.now } }],
      checkInAt: { type: Date, default: Date.now },
      deliveredAt: { type: Date },
    },
    { timestamps: true }
  )
);

export const JobTask = mongoose.model(
  'JobTask',
  new Schema(
    {
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true, index: true },
      assignedMechanicId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
      title: { type: String, required: true },
      status: { type: String, enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'], default: 'PENDING' },
      laborHours: { type: Number, default: 1.5 },
      technicalNotes: { type: String, default: '' },
      partsUsed: [{ partId: { type: Schema.Types.ObjectId, ref: 'SparePart' }, partName: String, qty: Number, unitPrice: Number }],
    },
    { timestamps: true }
  )
);

export const MechanicAssignment = mongoose.model(
  'MechanicAssignment',
  new Schema(
    {
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true },
      mechanicId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      assignedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      status: { type: String, enum: ['ASSIGNED', 'ACTIVE', 'COMPLETED'], default: 'ASSIGNED' },
    },
    { timestamps: true }
  )
);

export const ServiceEstimate = mongoose.model(
  'ServiceEstimate',
  new Schema(
    {
      estimateNumber: { type: String, required: true, unique: true },
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true, index: true },
      advisorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      versionNumber: { type: Number, default: 1 },
      laborCharge: { type: Number, required: true },
      partsCharge: { type: Number, required: true },
      additionalServicesCharge: { type: Number, default: 0 },
      discountAmount: { type: Number, default: 0 },
      taxAmount: { type: Number, required: true },
      totalAmount: { type: Number, required: true },
      estimatedHours: { type: Number, default: 4 },
      status: { type: String, enum: ['PENDING_APPROVAL', 'APPROVED', 'REJECTED'], default: 'PENDING_APPROVAL', index: true },
      notes: String,
    },
    { timestamps: true }
  )
);

export const EstimateVersion = mongoose.model(
  'EstimateVersion',
  new Schema(
    {
      estimateId: { type: Schema.Types.ObjectId, ref: 'ServiceEstimate', required: true, index: true },
      versionNumber: { type: Number, required: true },
      totalAmount: { type: Number, required: true },
      summary: String,
    },
    { timestamps: true }
  )
);

export const EstimateApproval = mongoose.model(
  'EstimateApproval',
  new Schema(
    {
      estimateId: { type: Schema.Types.ObjectId, ref: 'ServiceEstimate', required: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      decision: { type: String, enum: ['APPROVED', 'REJECTED'], required: true },
      remarks: String,
    },
    { timestamps: true }
  )
);
