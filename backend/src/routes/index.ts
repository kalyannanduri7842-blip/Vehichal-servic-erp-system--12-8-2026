import { Router } from 'express';
import { getDatabaseMode } from '../config/database';
import { cacheService } from '../config/redis';
import { UserRole } from '../constants/enums';
import * as ctrl from '../controllers/autocareController';
import { emailProviderStatus } from '../integrations/notificationService';
import { razorpayGateway } from '../integrations/razorpayService';
import { authenticate, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    service: 'AUTOCARE PRO Vehicle Service API',
    databaseMode: getDatabaseMode(),
    cacheMode: cacheService.mode(),
    paymentProvider: razorpayGateway.mode(),
    isPaymentSimulated: razorpayGateway.isSimulated(),
    emailProvider: emailProviderStatus(),
  });
});

// Auth & Catalog
router.post('/auth/register', ctrl.register);
router.post('/auth/login', ctrl.login);
router.post('/auth/refresh', ctrl.refresh);
router.get('/catalog', ctrl.getCatalog);

// Customer Vehicles & Appointments
router.get('/vehicles', authenticate, ctrl.listMyVehicles);
router.post('/vehicles', authenticate, ctrl.addVehicle);
router.get('/appointments', authenticate, ctrl.listAppointments);
router.post('/appointments', authenticate, ctrl.createAppointment);

// Job Cards, Inspections, Versioned Estimates & Approval
router.get('/job-cards', authenticate, ctrl.listJobCards);
router.post('/job-cards', authenticate, authorize(UserRole.SERVICE_ADVISOR, UserRole.SERVICE_CENTER_ADMIN, UserRole.SUPER_ADMIN), ctrl.createJobCard);
router.get('/estimates', authenticate, ctrl.listEstimates);
router.post('/estimates', authenticate, authorize(UserRole.SERVICE_ADVISOR, UserRole.SERVICE_CENTER_ADMIN, UserRole.SUPER_ADMIN), ctrl.createEstimate);
router.post('/estimates/:id/approve', authenticate, authorize(UserRole.CUSTOMER, UserRole.SUPER_ADMIN), ctrl.decideEstimate);

// Mechanic Workbench
router.get('/mechanic/tasks', authenticate, authorize(UserRole.MECHANIC, UserRole.SERVICE_ADVISOR, UserRole.SERVICE_CENTER_ADMIN, UserRole.SUPER_ADMIN), ctrl.listMechanicTasks);
router.patch('/mechanic/tasks/:id', authenticate, authorize(UserRole.MECHANIC, UserRole.SERVICE_ADVISOR, UserRole.SERVICE_CENTER_ADMIN, UserRole.SUPER_ADMIN), ctrl.updateMechanicTask);

// Spare Parts Inventory, Billing, Reviews & Support
router.get('/inventory/parts', authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.SERVICE_CENTER_ADMIN, UserRole.SERVICE_ADVISOR, UserRole.MECHANIC), ctrl.listSparePartsInventory);
router.get('/billing', authenticate, ctrl.listInvoicesAndPayments);
router.post('/payments/verify', authenticate, ctrl.verifyPayment);
router.post('/reviews', authenticate, ctrl.submitReview);
router.get('/support/tickets', authenticate, ctrl.supportTickets);
router.post('/support/tickets', authenticate, ctrl.supportTickets);
router.get('/notifications', authenticate, ctrl.notifications);
router.post('/notifications/read-all', authenticate, ctrl.notifications);

// Super Admin & Center Governance
router.get('/admin/analytics', authenticate, authorize(UserRole.SUPER_ADMIN, UserRole.SERVICE_CENTER_ADMIN), ctrl.adminAnalytics);
router.get('/admin/governance', authenticate, authorize(UserRole.SUPER_ADMIN), ctrl.adminUsersAndAudit);
router.patch('/admin/centers/:id', authenticate, authorize(UserRole.SUPER_ADMIN), ctrl.toggleCenterStatus);

export default router;
