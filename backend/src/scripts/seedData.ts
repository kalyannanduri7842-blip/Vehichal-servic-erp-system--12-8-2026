import bcrypt from 'bcryptjs';
import { AppointmentStatus, JobCardStatus, UserRole } from '../constants/enums';
import {
  Appointment,
  AuditLog,
  Branch,
  Customer,
  Employee,
  Inventory,
  Invoice,
  JobCard,
  JobTask,
  Notification,
  Payment,
  Permission,
  PurchaseOrder,
  Review,
  Role,
  ServiceCategory,
  ServiceCenter,
  ServiceEstimate,
  ServicePackage,
  SparePart,
  Supplier,
  SystemSetting,
  User,
  Vehicle,
  Warranty,
} from '../models';

export async function runSeedIfEmpty(): Promise<boolean> {
  if ((await User.countDocuments()) > 0) return false;

  const [admHash, ctrHash, advHash, mechHash, custHash] = await Promise.all([
    bcrypt.hash('Admin@123', 10),
    bcrypt.hash('Center@123', 10),
    bcrypt.hash('Advisor@123', 10),
    bcrypt.hash('Mechanic@123', 10),
    bcrypt.hash('Customer@123', 10),
  ]);

  await Role.insertMany([
    { name: UserRole.SUPER_ADMIN, description: 'Global centers, subscriptions & governance' },
    { name: UserRole.SERVICE_CENTER_ADMIN, description: 'Branch staff, inventory & financials' },
    { name: UserRole.SERVICE_ADVISOR, description: 'Check-in, job cards & repair estimates' },
    { name: UserRole.MECHANIC, description: 'Assigned repairs, parts & quality sign-off' },
    { name: UserRole.CUSTOMER, description: 'Vehicles, bookings, estimate approval & invoices' },
  ]);
  await Permission.insertMany([
    { code: 'JOBCARD_WRITE', module: 'Service' },
    { code: 'PARTS_DEDUCT', module: 'Inventory' },
  ]);
  await SystemSetting.create({ key: 'platform.tax.gst', value: '18', description: 'GST percent on labor & parts' });

  const center = await ServiceCenter.create({ code: 'AC-SC-01', name: 'AutoCare Pro India Network' });
  const branchSpecs = [
    ['AC-HYD', 'AutoCare Jubilee Hills Service Hub', 'Hyderabad', 'Road No 45, Jubilee Hills, Hyderabad'],
    ['AC-BLR', 'AutoCare Indiranagar Workshop', 'Bengaluru', '100 Feet Road, Indiranagar, Bengaluru'],
    ['AC-CHN', 'AutoCare Guindy Express Center', 'Chennai', 'GST Road, Guindy, Chennai'],
    ['AC-VJA', 'AutoCare Benz Circle Garage', 'Vijayawada', 'MG Road, Vijayawada'],
  ];
  const branches = [];
  for (const b of branchSpecs) {
    branches.push(await Branch.create({ serviceCenterId: center._id, code: b[0], name: b[1], city: b[2], address: b[3], phone: '+91 40 4800 9000' }));
  }

  const superAdmin = await User.create({ fullName: 'Prakash Rao (Super Admin)', email: 'admin@autocare.com', passwordHash: admHash, role: UserRole.SUPER_ADMIN });
  await User.create({ fullName: 'Harsha Vardhan (Center Admin)', email: 'center@autocare.com', passwordHash: ctrHash, role: UserRole.SERVICE_CENTER_ADMIN, serviceCenterId: center._id, branchId: branches[0]._id });
  const advisor = await User.create({ fullName: 'Sneha Reddy (Service Advisor)', email: 'advisor@autocare.com', passwordHash: advHash, role: UserRole.SERVICE_ADVISOR, branchId: branches[0]._id });
  const mechanic = await User.create({ fullName: 'Ramesh Nair (Master Tech)', email: 'mechanic@autocare.com', passwordHash: mechHash, role: UserRole.MECHANIC, branchId: branches[0]._id });
  await Employee.create({ userId: advisor._id, branchId: branches[0]._id, employeeCode: 'AC-EMP-01', specialization: 'Customer Intake & Diagnostics' });
  await Employee.create({ userId: mechanic._id, branchId: branches[0]._id, employeeCode: 'AC-EMP-02', specialization: 'Engine, Brake & EV Systems' });

  const customers = [];
  const custVehicles = [];
  const carModels = [
    ['Hyundai', 'Creta SX', 'Diesel', 'Automatic'],
    ['Maruti', 'Swift ZXI', 'Petrol', 'Manual'],
    ['Tata', 'Nexon EV Max', 'Electric', 'Automatic'],
    ['Honda', 'City VX', 'Petrol', 'Automatic'],
    ['Mahindra', 'XUV700 AX7', 'Diesel', 'Automatic'],
  ];
  for (let i = 0; i < 12; i++) {
    const cu = await User.create({
      fullName: i === 0 ? 'Karthikeya Sharma' : `Vehicle Owner ${i + 1}`,
      email: i === 0 ? 'customer@autocare.com' : `owner${i + 1}@autocare.demo`,
      phone: `+91 98480 700${String(i + 1).padStart(2, '0')}`,
      passwordHash: custHash,
      role: UserRole.CUSTOMER,
    });
    await Customer.create({ userId: cu._id, city: branches[i % branches.length].city });
    customers.push(cu);

    const m = carModels[i % carModels.length];
    custVehicles.push(
      await Vehicle.create({
        customerId: cu._id,
        registrationNumber: `TS-09-AC-${1100 + i}`,
        brand: m[0],
        modelName: m[1],
        manufacturingYear: 2023,
        fuelType: m[2],
        transmission: m[3],
        vinNumber: `MA1TA2MK0P2${10000 + i}`,
        engineNumber: `D4FA78${200 + i}`,
        odometerKm: 18500 + i * 1200,
        insuranceExpiry: new Date(Date.now() + 260 * 86400 * 1000),
        pucExpiry: new Date(Date.now() + 140 * 86400 * 1000),
      })
    );
  }

  // Categories & Packages
  const catSpecs = [
    ['General Servicing', 'general-servicing'],
    ['Oil Change', 'oil-change'],
    ['Brake Inspection & Repair', 'brake-repair'],
    ['AC Servicing', 'ac-servicing'],
    ['Battery & Electrical', 'battery-electrical'],
    ['Wheel Alignment', 'wheel-alignment'],
  ];
  const cats = [];
  for (const c of catSpecs) cats.push(await ServiceCategory.create({ name: c[0], slug: c[1] }));

  const packages = await ServicePackage.insertMany([
    { categoryId: cats[0]._id, name: 'Comprehensive 40-Point Periodic Service', description: 'Synthetic oil, oil/air filter replacement, brake clean & diagnostic scan', estimatedPrice: 4499, laborCharge: 1600, estimatedDurationHours: 4, warrantyMonths: 6, requiredPartSkus: ['PART-OIL-5W30', 'PART-FIL-01'] },
    { categoryId: cats[1]._id, name: 'Express Synthetic Oil & Filter Change', description: 'Full drain and OEM synthetic oil refill with 15-point safety check', estimatedPrice: 2499, laborCharge: 750, estimatedDurationHours: 2, warrantyMonths: 3, requiredPartSkus: ['PART-OIL-5W30'] },
    { categoryId: cats[2]._id, name: 'Front & Rear Brake Pad Overhaul', description: 'Ceramic brake pad replacement, rotor skimming & brake fluid bleed', estimatedPrice: 3899, laborCharge: 1200, estimatedDurationHours: 3, warrantyMonths: 6, requiredPartSkus: ['PART-BRK-02'] },
    { categoryId: cats[3]._id, name: 'Dual-Zone AC Gas & Coil Disinfection', description: 'Refrigerant recovery/recharge, condenser wash & cabin HEPA filter', estimatedPrice: 2799, laborCharge: 1000, estimatedDurationHours: 2, warrantyMonths: 6 },
    { categoryId: cats[5]._id, name: '3D Laser Wheel Alignment & Balancing', description: '4-wheel laser camber/caster alignment & digital balancing', estimatedPrice: 1299, laborCharge: 900, estimatedDurationHours: 1, warrantyMonths: 3 },
  ]);

  // Spare Parts, Suppliers, Inventory
  const sup = await Supplier.create({ code: 'SUP-OEM-01', name: 'Bosch & Mobis OEM Auto Parts', phone: '+91 40 2700 4455', city: 'Hyderabad' });
  const parts = await SparePart.insertMany([
    { partNumber: 'PART-OIL-5W30', barcode: '8909001001', name: 'Castrol Edge 5W-30 Synthetic Oil (4L)', category: 'Lubricants', brand: 'Castrol', purchasePrice: 1450, sellingPrice: 1950, minStockLevel: 10 },
    { partNumber: 'PART-FIL-01', barcode: '8909001002', name: 'Bosch Spin-On Oil Filter', category: 'Filters', brand: 'Bosch', purchasePrice: 280, sellingPrice: 450, minStockLevel: 15 },
    { partNumber: 'PART-BRK-02', barcode: '8909001003', name: 'Brembo Ceramic Front Brake Pads', category: 'Brakes', brand: 'Brembo', purchasePrice: 1850, sellingPrice: 2650, minStockLevel: 8 },
    { partNumber: 'PART-BAT-04', barcode: '8909001004', name: 'Amaron DIN60 AGM Battery', category: 'Battery', brand: 'Amaron', purchasePrice: 4800, sellingPrice: 6200, minStockLevel: 5 },
  ]);
  for (const br of branches) {
    for (const pt of parts) {
      await Inventory.create({ partId: pt._id, branchId: br._id, availableQty: 35, reservedQty: 0 });
    }
  }
  await PurchaseOrder.create({ poNumber: 'PO-AC-101', supplierId: sup._id, branchId: branches[0]._id, partId: parts[0]._id, quantity: 20, totalAmount: 29000, status: 'ORDERED' });

  // Sample Appointments, Job Cards, Estimates, Tasks, Invoices & Reviews
  for (let i = 0; i < 4; i++) {
    const cust = customers[i];
    const veh = custVehicles[i];
    const pkg = packages[i % packages.length];
    const isCompleted = i >= 2;
    const appt = await Appointment.create({
      appointmentNumber: `APT-900${i + 1}`,
      customerId: cust._id,
      vehicleId: veh._id,
      branchId: branches[0]._id,
      servicePackageId: pkg._id,
      slotDate: '2026-12-10',
      slotTime: `1${i}:00`,
      problemDescription: i === 0 ? 'Brake squeal on highway & periodic check due' : 'Scheduled 20,000 km servicing',
      status: isCompleted ? AppointmentStatus.COMPLETED : AppointmentStatus.CHECKED_IN,
    });

    const jc = await JobCard.create({
      jobCardNumber: `JC-700${i + 1}`,
      qrCodePayload: `AUTOCARE:JC-700${i + 1}`,
      appointmentId: appt._id,
      customerId: cust._id,
      vehicleId: veh._id,
      branchId: branches[0]._id,
      advisorId: advisor._id,
      mechanicId: mechanic._id,
      status: isCompleted ? JobCardStatus.DELIVERED : i === 0 ? JobCardStatus.WAITING_FOR_APPROVAL : JobCardStatus.REPAIR_IN_PROGRESS,
      customerComplaints: appt.problemDescription,
      timeline: [{ status: JobCardStatus.VEHICLE_RECEIVED, notes: 'Checked in at Jubilee Hills bay', by: String(advisor._id), at: new Date() }],
      deliveredAt: isCompleted ? new Date() : undefined,
    });

    await ServiceEstimate.create({
      estimateNumber: `EST-700${i + 1}`,
      jobCardId: jc._id,
      advisorId: advisor._id,
      laborCharge: pkg.laborCharge,
      partsCharge: pkg.estimatedPrice - pkg.laborCharge,
      taxAmount: Math.round(pkg.estimatedPrice * 0.18),
      totalAmount: Math.round(pkg.estimatedPrice * 1.18),
      status: i === 0 ? 'PENDING_APPROVAL' : 'APPROVED',
    });

    await JobTask.create({
      jobCardId: jc._id,
      assignedMechanicId: mechanic._id,
      title: `Bay Service: ${pkg.name}`,
      status: isCompleted ? 'COMPLETED' : 'IN_PROGRESS',
    });

    if (isCompleted) {
      const tot = Math.round(pkg.estimatedPrice * 1.18);
      const inv = await Invoice.create({
        invoiceNumber: `ACINV-700${i + 1}`,
        jobCardId: jc._id,
        customerId: cust._id,
        branchId: branches[0]._id,
        laborCharge: pkg.laborCharge,
        partsCharge: pkg.estimatedPrice - pkg.laborCharge,
        taxAmount: Math.round(pkg.estimatedPrice * 0.18),
        totalAmount: tot,
        paymentStatus: 'PAID',
      });
      await Payment.create({ invoiceId: inv._id, customerId: cust._id, providerOrderId: `ac_seed_${i}`, status: 'PAID', amount: tot, paidAt: new Date() });
      await Warranty.create({ warrantyNumber: `WRN-700${i + 1}`, jobCardId: jc._id, vehicleId: veh._id, customerId: cust._id, coverageSummary: '6-Month Workmanship & Parts Warranty', validUntil: new Date(Date.now() + 180 * 86400 * 1000) });
      await Review.create({ jobCardId: jc._id, customerId: cust._id, branchId: branches[0]._id, rating: 5, comment: 'Transparent digital estimate and crisp mechanical work!' });
    }
  }

  await Notification.create({ userId: customers[0]._id, title: 'Estimate Ready for Approval', message: 'EST-7001 is waiting for your approval.', type: 'ESTIMATE_APPROVAL' });
  await AuditLog.create({ actorId: superAdmin._id, actorRole: UserRole.SUPER_ADMIN, action: 'SYSTEM_SEEDED', entityType: 'System', details: 'Seeded 4 branches, 5 packages, 12 vehicles, job cards & spare parts ledger' });
  return true;
}
