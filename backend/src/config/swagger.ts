export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'AUTOCARE PRO Vehicle Service API',
    version: '1.0.0',
    description: 'REST API v1 + Socket.IO platform for Super Admin, Service Center Admin, Service Advisor, Mechanic & Customer portals.',
  },
  servers: [{ url: '/api/v1' }],
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  security: [{ bearerAuth: [] }],
  paths: {
    '/health': { get: { summary: 'System health telemetry', responses: { '200': { description: 'OK' } } } },
    '/auth/login': { post: { summary: 'Authenticate user & issue JWT + Refresh token', responses: { '200': { description: 'OK' } } } },
    '/appointments': { post: { summary: 'Book service appointment with time-slot double-booking guard', responses: { '201': { description: 'Created' } } } },
    '/job-cards': { post: { summary: 'Check-in vehicle inspection & generate unique Job Card', responses: { '201': { description: 'Created' } } } },
    '/estimates': { post: { summary: 'Advisor creates versioned service estimate', responses: { '201': { description: 'Created' } } } },
    '/estimates/{id}/approve': { post: { summary: 'Customer approves or rejects service estimate', responses: { '200': { description: 'OK' } } } },
    '/mechanic/tasks/{id}': { patch: { summary: 'Mechanic updates repair task, labor hours & spare parts used', responses: { '200': { description: 'OK' } } } },
    '/payments/verify': { post: { summary: 'Verify Razorpay test / simulator payment & mark Invoice PAID', responses: { '200': { description: 'OK' } } } },
  },
};
