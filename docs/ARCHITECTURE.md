# AUTOCARE PRO — System Architecture

## 1. High-Level Topology
- **Frontend (`frontend/`, port `5180`):** React 18, TypeScript, Redux Toolkit (auth session), React Query (server cache & invalidation), React Router v7 (RBAC `RoleGuard`), Recharts, Socket.IO Client, Tailwind CSS.
- **Backend (`backend/`, port `8092`):** Express, TypeScript, Mongoose (34 domain models), Socket.IO server (`join:jobcard` rooms), JWT access/refresh tokens, Swagger UI (`/api-docs`).
- **Persistence & Caching:** MongoDB (with `mongodb-memory-server` fallback for zero-dependency execution) + Redis (with in-memory TTL store fallback when `REDIS_URL` is omitted).

## 2. Core Workflow State Machine
1. Customer registers vehicle (`POST /api/v1/vehicles`) and books a branch slot (`POST /api/v1/appointments`).
2. Service Advisor performs check-in inspection and opens Job Card (`POST /api/v1/job-cards`).
3. Service Advisor issues a versioned GST estimate (`POST /api/v1/estimates`).
4. Customer reviews and approves/rejects estimate (`POST /api/v1/estimates/:id/approve`). Approval automatically assigns or activates a `JobTask` for the mechanic.
5. Mechanic consumes spare parts (enforcing `availableQty >= partQty`) and marks task & quality check complete (`PATCH /api/v1/mechanic/tasks/:id`), generating an GST `Invoice` and pending `Payment` order.
6. Customer verifies payment (`POST /api/v1/payments/verify`), closing the Job Card as `DELIVERED` and generating a 6-month `Warranty`.

## 3. Domain Model Summary (34 Collections)
- **Identity & Centers:** `Role`, `Permission`, `User`, `ServiceCenter`, `Branch`, `Customer`, `Employee`, `Vehicle`
- **Service & Job Cards:** `ServiceCategory`, `ServicePackage`, `TimeSlot`, `Appointment`, `VehicleInspection`, `JobCard`, `JobTask`, `MechanicAssignment`, `ServiceEstimate`, `EstimateVersion`, `EstimateApproval`
- **Inventory, Billing & Governance:** `SparePart`, `Inventory`, `InventoryTransaction`, `Supplier`, `PurchaseOrder`, `GoodsReceipt`, `Invoice`, `Payment`, `Refund`, `Warranty`, `Notification`, `SupportTicket`, `Review`, `AuditLog`, `SystemSetting`
