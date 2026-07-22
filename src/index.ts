import { Hono } from 'hono';
import type { Env } from './env';
import { handleClerkWebhook } from './routes/webhooks/clerk';

// Phase 1 scope only: provisioning. The full /api/db/* surface (Phase 2), billing routes
// (Phase 6), and attachment upload/read routes (Phase 1.6's other half) get added to this
// same app in later phases - this file will grow, this isn't the final shape.
const app = new Hono<{ Bindings: Env }>();

app.get('/health', (c) => c.json({ ok: true }));

app.post('/webhooks/clerk', (c) => handleClerkWebhook(c.req.raw, c.env));

export default app;
