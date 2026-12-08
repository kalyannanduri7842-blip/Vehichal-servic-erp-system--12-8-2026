import mongoose, { Document, Schema } from 'mongoose';
import { AccountStatus, UserRole } from '../constants/enums';

export const Role = mongoose.model(
  'Role',
  new Schema({ name: { type: String, required: true, unique: true }, description: String }, { timestamps: true })
);

export const Permission = mongoose.model(
  'Permission',
  new Schema({ code: { type: String, required: true, unique: true }, module: String }, { timestamps: true })
);

export interface IUser extends Document {
  fullName: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: UserRole;
  serviceCenterId?: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  status: AccountStatus;
  refreshTokens: string[];
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
}

const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: String,
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), required: true, index: true },
    serviceCenterId: { type: Schema.Types.ObjectId, ref: 'ServiceCenter' },
    branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
    status: { type: String, enum: Object.values(AccountStatus), default: AccountStatus.ACTIVE },
    refreshTokens: [{ type: String }],
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);
export const User = mongoose.model<IUser>('User', userSchema);

export const ServiceCenter = mongoose.model(
  'ServiceCenter',
  new Schema(
    {
      code: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      subscriptionPlan: { type: String, default: 'ENTERPRISE' },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Branch = mongoose.model(
  'Branch',
  new Schema(
    {
      serviceCenterId: { type: Schema.Types.ObjectId, ref: 'ServiceCenter', required: true, index: true },
      code: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      city: { type: String, required: true, index: true },
      address: { type: String, required: true },
      phone: { type: String, required: true },
      baysCapacityPerSlot: { type: Number, default: 6 },
      isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Customer = mongoose.model(
  'Customer',
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
      city: { type: String, default: 'Hyderabad' },
      address: { type: String, default: '' },
      loyaltyPoints: { type: Number, default: 100 },
    },
    { timestamps: true }
  )
);

export const Employee = mongoose.model(
  'Employee',
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
      employeeCode: { type: String, required: true, unique: true },
      specialization: { type: String, default: 'Diagnostics & Periodic Service' },
      isAvailable: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Vehicle = mongoose.model(
  'Vehicle',
  new Schema(
    {
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      registrationNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
      brand: { type: String, required: true },
      modelName: { type: String, required: true },
      manufacturingYear: { type: Number, required: true },
      fuelType: { type: String, enum: ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid'], required: true },
      transmission: { type: String, enum: ['Manual', 'Automatic'], required: true },
      color: { type: String, default: 'Pearl White' },
      vinNumber: { type: String, required: true },
      engineNumber: { type: String, required: true },
      odometerKm: { type: Number, default: 15000 },
      insuranceExpiry: { type: Date, required: true },
      pucExpiry: { type: Date, required: true },
      imageUrl: { type: String },
    },
    { timestamps: true }
  )
);
