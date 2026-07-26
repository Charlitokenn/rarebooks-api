import { createClerkClient } from '@clerk/backend';
import type { Context, Next } from 'hono';
import type { Env } from '../env';

type Vars = {
  userId: string;
  orgId: string;
  neonConnectionUri: string;
};

interface CachedOrgMeta {
  neonConnectionUri: string;
  subscriptionStatus: string;
}

export async function clerkAuth(c: Context<{ Bindings: Env; Variables: Vars }>, next: Next) {
  const clerk = createClerkClient({ secretKey: c.env.CLERK_SECRET_KEY });

  // authenticateRequest (not the lower-level verifyToken) is Clerk's documented pattern for
  // non-Next.js backends - it reads the session token from the request's cookies/headers
  // itself. authorizedParties matters specifically because rarebooks.cc and app.rarebooks.cc
  // are subdomains of one root domain, and Clerk shares session cookies across all
  // subdomains of a root domain by default - without this allowlist, a compromised or
  // unrelated subdomain could mint a session this API would accept.
  const authedRequest = await clerk.authenticateRequest(c.req.raw, {
    authorizedParties: ['https://rarebooks.cc', 'https://app.rarebooks.cc'],
  });

  const auth = authedRequest.toAuth();
  if (!auth?.userId) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  if (!auth.orgId) {
    return c.json({ error: 'No active organization selected' }, 400);
  }

  // Cache org metadata (specifically the Neon connection string) for a few minutes in KV,
  // to avoid a Clerk Backend API round-trip on every single database call.
  const cacheKey = `org-meta:${auth.orgId}`;
  let orgMeta = await c.env.ORG_META_CACHE.get<CachedOrgMeta>(cacheKey, 'json');

  if (!orgMeta) {
    const org = await clerk.organizations.getOrganization({ organizationId: auth.orgId });
    orgMeta = {
      neonConnectionUri: org.privateMetadata.neonConnectionUri as string,
      subscriptionStatus: org.publicMetadata?.subscriptionStatus as string,
    };
    if (!orgMeta.neonConnectionUri) {
      return c.json({ error: 'Organization is still being provisioned, try again shortly' }, 503);
    }
    await c.env.ORG_META_CACHE.put(cacheKey, JSON.stringify(orgMeta), { expirationTtl: 300 });
  }

  if (!orgMeta.neonConnectionUri) {
    return c.json({ error: 'Organization is still being provisioned, try again shortly' }, 503);
  }

  // Billing gate - the "simplest method" requested: check Organization.publicMetadata
  // directly. Every /api/* route is gated, not just writes, per that same instruction.
  if (!['trialing', 'active'].includes(orgMeta.subscriptionStatus)) {
    return c.json({ error: 'Subscription inactive', code: 'SUBSCRIPTION_REQUIRED' }, 402);
  }

  c.set('userId', auth.userId);
  c.set('orgId', auth.orgId);
  c.set('neonConnectionUri', orgMeta.neonConnectionUri);
  await next();
}


