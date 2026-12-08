import mongoose, { Schema } from 'mongoose';

export const SparePart = mongoose.model(
  'SparePart',
  new Schema(
    {
      partNumber: { type: String, required: true, unique: true, uppercase: true },
      barcode: { type: String, required: true, unique: true },
      name: { type: String, required: true, index: true },
      category: { type: String, required: true },
      brand: { type: String, required: true },
      purchasePrice: { type: Number, required: true },
      sellingPrice: { type: Number, required: true },
      minStockLevel: { type: Number, default: 10 },
    },
    { timestamps: true }
  )
);

const inventorySchema = new Schema(
  {
    partId: { type: Schema.Types.ObjectId, ref: 'SparePart', required: true, index: true },
    branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
    availableQty: { type: Number, required: true, default: 0, min: 0 },
    reservedQty: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true }
);
inventorySchema.index({ partId: 1, branchId: 1 }, { unique: true });
export const Inventory = mongoose.model('Inventory', inventorySchema);

export const InventoryTransaction = mongoose.model(
  'InventoryTransaction',
  new Schema(
    {
      partId: { type: Schema.Types.ObjectId, ref: 'SparePart', required: true, index: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
      movementType: { type: String, enum: ['RECEIPT', 'JOB_USAGE', 'ADJUSTMENT'], required: true },
      qtyDelta: { type: Number, required: true },
      balanceAfter: { type: Number, required: true },
      referenceNumber: { type: String, required: true },
      actorId: { type: Schema.Types.ObjectId, ref: 'User' },
    },
    { timestamps: true }
  )
);

export const Supplier = mongoose.model(
  'Supplier',
  new Schema(
    {
      code: { type: String, required: true, unique: true },
      name: { type: String, required: true },
      phone: String,
      city: String,
    },
    { timestamps: true }
  )
);

export const PurchaseOrder = mongoose.model(
  'PurchaseOrder',
  new Schema(
    {
      poNumber: { type: String, required: true, unique: true },
      supplierId: { type: Schema.Types.ObjectId, ref: 'Supplier', required: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true },
      partId: { type: Schema.Types.ObjectId, ref: 'SparePart', required: true },
      quantity: { type: Number, required: true },
      totalAmount: { type: Number, required: true },
      status: { type: String, enum: ['ORDERED', 'RECEIVED'], default: 'ORDERED' },
    },
    { timestamps: true }
  )
);

export const GoodsReceipt = mongoose.model(
  'GoodsReceipt',
  new Schema(
    {
      grnNumber: { type: String, required: true, unique: true },
      purchaseOrderId: { type: Schema.Types.ObjectId, ref: 'PurchaseOrder', required: true },
      receivedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      receivedQty: { type: Number, required: true },
    },
    { timestamps: true }
  )
);

export const Invoice = mongoose.model(
  'Invoice',
  new Schema(
    {
      invoiceNumber: { type: String, required: true, unique: true },
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true, unique: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true },
      laborCharge: { type: Number, required: true },
      partsCharge: { type: Number, required: true },
      taxAmount: { type: Number, required: true },
      discountAmount: { type: Number, default: 0 },
      totalAmount: { type: Number, required: true },
      paymentStatus: { type: String, enum: ['PENDING', 'PAID', 'REFUNDED'], default: 'PENDING', index: true },
    },
    { timestamps: true }
  )
);

export const Payment = mongoose.model(
  'Payment',
  new Schema(
    {
      invoiceId: { type: Schema.Types.ObjectId, ref: 'Invoice', required: true, unique: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      provider: { type: String, enum: ['RAZORPAY_TEST', 'AUTOCARE_SIMULATOR', 'CASH'], default: 'AUTOCARE_SIMULATOR' },
      providerOrderId: { type: String, required: true },
      providerPaymentId: String,
      signature: String,
      status: { type: String, enum: ['PENDING', 'PAID', 'FAILED', 'REFUNDED'], default: 'PENDING', index: true },
      amount: { type: Number, required: true },
      isSimulated: { type: Boolean, default: true },
      paidAt: Date,
    },
    { timestamps: true }
  )
);

export const Refund = mongoose.model(
  'Refund',
  new Schema(
    {
      refundRef: { type: String, required: true, unique: true },
      paymentId: { type: Schema.Types.ObjectId, ref: 'Payment', required: true },
      amount: { type: Number, required: true },
      reason: { type: String, required: true },
      status: { type: String, enum: ['PROCESSED'], default: 'PROCESSED' },
    },
    { timestamps: true }
  )
);

export const Warranty = mongoose.model(
  'Warranty',
  new Schema(
    {
      warrantyNumber: { type: String, required: true, unique: true },
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true },
      vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      coverageSummary: { type: String, required: true },
      validUntil: { type: Date, required: true },
    },
    { timestamps: true }
  )
);

export const Notification = mongoose.model(
  'Notification',
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      title: { type: String, required: true },
      message: { type: String, required: true },
      type: { type: String, required: true },
      referenceId: String,
      isRead: { type: Boolean, default: false, index: true },
    },
    { timestamps: true }
  )
);

export const SupportTicket = mongoose.model(
  'SupportTicket',
  new Schema(
    {
      ticketNumber: { type: String, required: true, unique: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      subject: { type: String, required: true },
      description: { type: String, required: true },
      priority: { type: String, default: 'MEDIUM' },
      status: { type: String, enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED'], default: 'OPEN' },
      adminResponse: String,
    },
    { timestamps: true }
  )
);

export const Review = mongoose.model(
  'Review',
  new Schema(
    {
      jobCardId: { type: Schema.Types.ObjectId, ref: 'JobCard', required: true },
      customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
      branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true },
      rating: { type: Number, required: true, min: 1, max: 5 },
      comment: String,
    },
    { timestamps: true }
  )
);

export const AuditLog = mongoose.model(
  'AuditLog',
  new Schema(
    {
      actorId: { type: Schema.Types.ObjectId, ref: 'User' },
      actorRole: String,
      action: { type: String, required: true, index: true },
      entityType: { type: String, required: true },
      entityId: String,
      details: String,
    },
    { timestamps: true }
  )
);

export const SystemSetting = mongoose.model(
  'SystemSetting',
  new Schema(
    {
      key: { type: String, required: true, unique: true },
      value: { type: String, required: true },
      description: String,
    },
    { timestamps: true }
  )
);
