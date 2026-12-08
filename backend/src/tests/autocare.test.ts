import request from 'supertest';
import { createApp } from '../app';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { runSeedIfEmpty } from '../scripts/seedData';

const app = createApp();

beforeAll(async () => {
  await connectDatabase();
  await runSeedIfEmpty();
});

afterAll(async () => {
  await disconnectDatabase();
});

describe('AUTOCARE PRO End-to-End Workflows & RBAC Tests', () => {
  let custToken = '';
  let advisorToken = '';
  let mechToken = '';
  let adminToken = '';
  let vehicleId = '';
  let appointmentId = '';
  let jobCardId = '';
  let estimateId = '';

  it('registers customer, verifies vehicle creation, slot booking & double-booking guard', async () => {
    const reg = await request(app).post('/api/v1/auth/register').send({
      fullName: 'Rohan Test Owner',
      email: 'rohan@autocare.test',
      password: 'Password@123',
      city: 'Hyderabad',
    });
    expect(reg.status).toBe(201);
    custToken = reg.body.data.accessToken;

    const veh = await request(app)
      .post('/api/v1/vehicles')
      .set('Authorization', `Bearer ${custToken}`)
      .send({
        registrationNumber: 'TS-09-TEST-9911',
        brand: 'Tata',
        modelName: 'Harrier XZ',
        manufacturingYear: 2024,
        fuelType: 'Diesel',
        transmission: 'Automatic',
      });
    expect(veh.status).toBe(201);
    vehicleId = veh.body.data._id;

    const cat = (await request(app).get('/api/v1/catalog')).body.data;
    const branchId = cat.branches[0]._id;
    const pkgId = cat.packages[0]._id;

    const apt = await request(app)
      .post('/api/v1/appointments')
      .set('Authorization', `Bearer ${custToken}`)
      .send({ vehicleId, branchId, servicePackageId: pkgId, slotDate: '2026-12-18', slotTime: '11:00', problemDescription: 'AC cooling check' });
    expect(apt.status).toBe(201);
    appointmentId = apt.body.data._id;

    // Double booking same vehicle + slot rejected with 409 Conflict
    const dup = await request(app)
      .post('/api/v1/appointments')
      .set('Authorization', `Bearer ${custToken}`)
      .send({ vehicleId, branchId, servicePackageId: pkgId, slotDate: '2026-12-18', slotTime: '11:00' });
    expect(dup.status).toBe(409);
  });

  it('enforces RBAC, executes Job Card -> Estimate Approval -> Mechanic Spare Part Deduction -> Payment', async () => {
    // Customer blocked from admin analytics
    expect((await request(app).get('/api/v1/admin/analytics').set('Authorization', `Bearer ${custToken}`)).status).toBe(403);

    advisorToken = (await request(app).post('/api/v1/auth/login').send({ email: 'advisor@autocare.com', password: 'Advisor@123' })).body.data.accessToken;
    mechToken = (await request(app).post('/api/v1/auth/login').send({ email: 'mechanic@autocare.com', password: 'Mechanic@123' })).body.data.accessToken;
    adminToken = (await request(app).post('/api/v1/auth/login').send({ email: 'admin@autocare.com', password: 'Admin@123' })).body.data.accessToken;

    const jcRes = await request(app)
      .post('/api/v1/job-cards')
      .set('Authorization', `Bearer ${advisorToken}`)
      .send({ appointmentId, odometerKm: 24500, fuelLevelPct: 75, exteriorNotes: 'Minor dust' });
    expect(jcRes.status).toBe(201);
    jobCardId = jcRes.body.data._id;

    const estRes = await request(app)
      .post('/api/v1/estimates')
      .set('Authorization', `Bearer ${advisorToken}`)
      .send({ jobCardId, laborCharge: 1500, partsCharge: 2650, notes: 'Brake pads & oil service' });
    expect(estRes.status).toBe(201);
    estimateId = estRes.body.data._id;

    const approve = await request(app)
      .post(`/api/v1/estimates/${estimateId}/approve`)
      .set('Authorization', `Bearer ${custToken}`)
      .send({ decision: 'APPROVED' });
    expect(approve.status).toBe(200);
    expect(approve.body.data.jobCard.status).toBe('REPAIR_IN_PROGRESS');

    const tasks = (await request(app).get('/api/v1/mechanic/tasks').set('Authorization', `Bearer ${mechToken}`)).body.data;
    const myTask = tasks.find((t: { jobCardId?: { _id: string } }) => t.jobCardId?._id === jobCardId);
    expect(myTask).toBeDefined();

    const parts = (await request(app).get('/api/v1/inventory/parts').set('Authorization', `Bearer ${mechToken}`)).body.data.parts;
    const finish = await request(app)
      .patch(`/api/v1/mechanic/tasks/${myTask._id}`)
      .set('Authorization', `Bearer ${mechToken}`)
      .send({ partId: parts[0]._id, partQty: 1, laborHours: 2.5, markReadyForDelivery: true });
    expect(finish.status).toBe(200);
    expect(finish.body.data.jobCard.status).toBe('READY_FOR_DELIVERY');

    const billing = (await request(app).get('/api/v1/billing').set('Authorization', `Bearer ${custToken}`)).body.data;
    const payRes = await request(app)
      .post('/api/v1/payments/verify')
      .set('Authorization', `Bearer ${custToken}`)
      .send({ paymentId: billing.payments[0]._id });
    expect(payRes.status).toBe(200);
    expect(payRes.body.data.invoice.paymentStatus).toBe('PAID');

    // Duplicate payment verification blocked
    expect((await request(app).post('/api/v1/payments/verify').set('Authorization', `Bearer ${custToken}`).send({ paymentId: billing.payments[0]._id })).status).toBe(409);

    const analytics = await request(app).get('/api/v1/admin/analytics').set('Authorization', `Bearer ${adminToken}`);
    expect(analytics.status).toBe(200);
    expect(analytics.body.data.kpis.completedServices).toBeGreaterThanOrEqual(3);
  });
});
