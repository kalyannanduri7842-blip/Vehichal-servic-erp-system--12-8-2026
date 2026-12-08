# AUTOCARE PRO — Enterprise Vehicle Service Management System

Full-stack multi-center Vehicle Service, Job Card, Spare Parts Inventory & Billing ERP built with **React + TypeScript + Tailwind CSS + Vite** and **Node.js + Express + MongoDB (Mongoose) + Socket.IO + JWT RBAC**.

## Key Enterprise Capabilities
- **5 Role-Specific Portals:** `CUSTOMER`, `SERVICE_ADVISOR`, `MECHANIC`, `SERVICE_CENTER_ADMIN`, and `SUPER_ADMIN`
- **Vehicle & Appointment Management:** Double-booking prevention (`vehicleId + slotDate + slotTime` check and `TimeSlot` bay capacity tracking)
- **Digital Job Card & Check-In Inspection:** QR payload generation, odometer/fuel intake logging, and real-time `Socket.IO` status updates (`VEHICLE_RECEIVED` -> `INITIAL_INSPECTION` -> `WAITING_FOR_APPROVAL` -> `REPAIR_IN_PROGRESS` -> `QUALITY_INSPECTION` -> `READY_FOR_DELIVERY` -> `DELIVERED`)
- **Versioned Estimates & Customer Approvals:** GST calculation (+18%), estimate versioning (`EstimateVersion`), and explicit approval audit trail
- **Zero-Negative Spare Parts Inventory:** Atomic stock validation, `InventoryTransaction` audit entries, automatic low-stock alerts, and supplier `PurchaseOrder` tracking
- **Payments & Warranties:** Order/signature payment gateway adapter (with failure simulation and duplicate verification lock), automated GST invoices, and 6-month service warranties
- **API Documentation:** OpenAPI / Swagger UI at `http://localhost:8092/api-docs/`

## Quick Start (Local Development)
1. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
2. Run backend (`http://localhost:8092`, auto-starts `mongodb-memory-server` & seeds demo data if `MONGO_URI` is unset):
   - `cd backend && npm run dev`
3. Run frontend (`http://localhost:5180`):
   - `cd frontend && npm run dev`

## Demo Credentials
- **Super Admin:** `admin@autocare.com` / `Admin@123`
- **Center Admin:** `center@autocare.com` / `Center@123`
- **Service Advisor:** `advisor@autocare.com` / `Advisor@123`
- **Mechanic:** `mechanic@autocare.com` / `Mechanic@123`
- **Customer:** `customer@autocare.com` / `Customer@123`
