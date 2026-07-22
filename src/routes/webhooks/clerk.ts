import { Webhook } from 'svix';
import { createClerkClient } from '@clerk/backend';
import type { Env } from '../../env';
import { provisionNeonProject } from '../../neon/provision';
import { runInitialMigration } from '../../neon/migrate';
import { provisionOrgStorage } from '../../neon/provisionStorage';

interface ClerkOrgCreatedEvent {
  type: string;
  data: {
    id: string;
    slug: string;
    public_metadata?: Record<string, unknown>;
  };
}

function defaultTrialEnd(): string {
  const d = new Date();
  // Matches AppConfig.trial.localDuration on rarebooks-site today - worth wiring this to
  // read from one shared source of truth later rather than two numbers that can drift.
  d.setDate(d.getDate() + 14);
  return d.toISOString();
}

export async function handleClerkWebhook(req: Request, env: Env): Promise<Response> {
  const payload = await req.text();
  const svixHeaders = {
    'svix-id': req.headers.get('svix-id') ?? '',
    'svix-timestamp': req.headers.get('svix-timestamp') ?? '',
    'svix-signature': req.headers.get('svix-signature') ?? '',
  };

  let evt: ClerkOrgCreatedEvent;
  try {
    const wh = new Webhook(env.CLERK_WEBHOOK_SECRET);
    evt = wh.verify(payload, svixHeaders) as ClerkOrgCreatedEvent;
  } catch (err) {
    return new Response(`Webhook signature verification failed: ${(err as Error).message}`, {
      status: 400,
    });
  }

  if (evt.type !== 'organization.created') {
    // Every other event type is a no-op for now - acknowledge so Clerk doesn't retry.
    return new Response('ignored', { status: 200 });
  }

  const org = evt.data;

  try {
    const { projectId, branchId, connectionUri } = await provisionNeonProject(env, org.slug);
    await runInitialMigration(connectionUri);
    const storage = await provisionOrgStorage(env, projectId, branchId, org.id, org.slug);

    const clerk = createClerkClient({ secretKey: env.CLERK_SECRET_KEY });
    await clerk.organizations.updateOrganizationMetadata(org.id, {
      // Backend-only - safe to hold the DB connection string and storage credentials here.
      privateMetadata: {
        neonProjectId: projectId,
        neonBranchId: branchId,
        neonConnectionUri: connectionUri,
        ...storage,
      },
      // Client-readable - this is what the billing gate (Phase 2/6) checks.
      publicMetadata: {
        subscriptionStatus: 'trialing',
        trialEndsAt: (org.public_metadata?.trialEndsAt as string | undefined) ?? defaultTrialEnd(),
        plan: (org.public_metadata?.plan as string | undefined) ?? 'diy',
      },
    });

    return new Response('ok', { status: 200 });
  } catch (err) {
    // Returning 500 makes Clerk retry the webhook delivery - reasonable default here since
    // a half-provisioned org (e.g. Neon project created but Clerk metadata write failed)
    // is a state you want surfaced and retried, not silently swallowed.
    console.error('organization.created provisioning failed', err);
    return new Response(`Provisioning failed: ${(err as Error).message}`, { status: 500 });
  }
}
