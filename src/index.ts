import { Hono } from 'hono';
import { cors } from 'hono/cors';
import type { Env } from './env';
import { handleClerkWebhook } from './routes/webhooks/clerk';
import { clerkAuth } from './auth/clerk';
import { PgDatabase, validateIdentifier } from './db/pg';
import schemaJson from './db/schema.json';

// Phase 6 (billing/ClickPesa routes + the scheduled() cron export) isn't wired in yet -
// this file grows again when that phase starts.
type Vars = { userId: string; orgId: string; neonConnectionUri: string };
const app = new Hono<{ Bindings: Env; Variables: Vars }>();

app.get('/health', (c) => c.json({ ok: true }));

app.post('/webhooks/clerk', (c) => handleClerkWebhook(c.req.raw, c.env));

// Local Vue dev (Phase 3) will run on localhost - add it here temporarily while building
// against `vite dev`, then drop it once app.rarebooks.cc is the only real caller (Phase 7a).
app.use(
  '/api/*',
  cors({
    origin: ['https://app.rarebooks.cc', 'http://localhost:5173'],
    credentials: true,
  }),
);
app.use('/api/*', clerkAuth);

// Bundled at build time from the rarebooks repo's schemas/ via
// scripts/generateSchemaJson.ts - regenerate + copy over whenever schemas change, same
// workflow as schemaSql.ts.
app.get('/api/db/schema', (c) => c.json({ data: schemaJson }));

// Closes a gap from Phase 1/2: nothing previously created a new org's SystemSettings row.
// Idempotent - DatabaseDemuxWeb's createNewDatabase() and connectToDatabase() both call
// this same endpoint (see that file's comment on why there's no create-vs-reconnect split
// worth making on the web). Country comes from Cloudflare's own geo data on the request,
// not the client, so it can't be spoofed by whatever a browser happens to send.
app.post('/api/db/connect', async (c) => {
  const db = new PgDatabase(c.get('neonConnectionUri'));
  try {
    const exists = await db.exists('SystemSettings');
    if (!exists) {
      const cfCountry = (c.req.raw as unknown as { cf?: { country?: string } }).cf?.country;
      const countryCode = cfCountry ?? 'TZ';
      await db.insert('SystemSettings', {
        name: 'SystemSettings',
        countryCode,
        dateFormat: 'yyyy-mm-dd',
        locale: 'en-US',
        displayPrecision: 2,
        currency: countryCode === 'TZ' ? 'TZS' : 'USD',
      });
      return c.json({ data: countryCode });
    }

    const row = await db.get('SystemSettings', 'SystemSettings', ['countryCode']);
    return c.json({ data: (row?.countryCode as string | undefined) ?? 'TZ' });
  } catch (err) {
    return c.json({ error: { name: 'DatabaseError', message: (err as Error).message } }, 500);
  } finally {
    c.executionCtx.waitUntil(db.close());
  }
});

app.post('/api/db/call', async (c) => {
  const { method, args } = await c.req.json<{ method: string; args: unknown[] }>();

  const allowed = [
    'insert', 'get', 'getAll', 'getSingleValues', 'rename',
    'update', 'delete', 'deleteAll', 'exists',
  ];
  if (!allowed.includes(method)) {
    return c.json({ error: { name: 'InvalidMethod', message: method } }, 400);
  }

  if (!Array.isArray(args)) {
    return c.json({ error: { name: 'InvalidArgs', message: 'args must be an array' } }, 400);
  }

  // Methods that take a schemaName/table identifier as args[0] need validation
  const methodsWithSchemaArg = [
    'insert', 'get', 'getAll', 'rename', 'update', 'delete', 'deleteAll', 'exists',
  ];
  if (methodsWithSchemaArg.includes(method)) {
    const schemaName = args[0];
    if (typeof schemaName !== 'string' || !validateIdentifier(schemaName)) {
      return c.json({ error: { name: 'InvalidIdentifier', message: 'Invalid schema/table identifier' } }, 400);
    }
  }

  const db = new PgDatabase(c.get('neonConnectionUri'));
  try {
    const data = await (db as unknown as Record<string, (...a: unknown[]) => Promise<unknown>>)[method](...args);
    return c.json({ data });
  } catch (err) {
    console.error('Database operation failed:', err);
    return c.json({ error: { name: 'DatabaseError', message: 'An error occurred while processing your request' } }, 500);
  } finally {
    c.executionCtx.waitUntil(db.close());
  }
});

export default app;
