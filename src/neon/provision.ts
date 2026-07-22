// Talks to the Neon API directly over fetch() rather than the official
// @neondatabase/api-client SDK. That SDK is built on axios, which is a real risk inside
// the Workers runtime (it's designed for Node/browser XHR, not the fetch-only Workers
// sandbox) - even with nodejs_compat there's no guarantee every axios code path works.
// The REST surface here is small enough that skipping the SDK removes that risk entirely
// for a handful of extra lines. @neondatabase/serverless (used in migrate.ts) is a
// different story - that one is purpose-built by Neon for edge runtimes like Workers.
import type { Env } from '../env';

const NEON_API_BASE = 'https://console.neon.tech/api/v2';

export interface ProvisionedProject {
  projectId: string;
  branchId: string;
  connectionUri: string;
}

interface NeonCreateProjectResponse {
  project: { id: string };
  connection_uris: { connection_uri: string }[];
  branch: { id: string };
}

export async function provisionNeonProject(
    env: Env,
    orgId: string,
    slug: string): Promise<ProvisionedProject> {
  const res = await fetch(`${NEON_API_BASE}/projects`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.NEON_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      project: {
        name: `rarebooks-${slug}`,
        // Object Storage (Phase 1.6) is currently us-east-2-only, so both DB and storage
        // live there for now rather than optimizing DB latency to Tanzania in isolation.
        // Revisit if Neon expands Object Storage's region list, or if this Worker->Neon
        // latency turns out to matter more than expected once you're testing against it.
        region_id: 'aws-us-east-2',
        pg_version: 17,
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Neon project creation failed (${res.status}): ${body}`);
  }

  const data = (await res.json()) as NeonCreateProjectResponse;
  return {
    projectId: data.project.id,
    branchId: data.branch.id,
    connectionUri: data.connection_uris[0].connection_uri,
  };
}
