import { S3mini } from 's3mini';
import type { Env } from '../env';

const NEON_API_BASE = 'https://console.neon.tech/api/v2';

export interface OrgStorageMeta {
  neonBucket: string;
  neonStorageEndpoint: string;
  neonStorageRegion: string;
  neonStorageAccessKeyId: string;
  neonStorageSecretAccessKey: string;
}

interface CredentialResponse {
  token_id: string; // maps to S3 accessKeyId - deliberately not named that by Neon's API
  s3_secret_access_key: string; // maps to S3 secretAccessKey
}

interface StorageInfoResponse {
  s3_endpoint: string;
  region: string;
  force_path_style: boolean;
}

export async function provisionOrgStorage(
    env: Env,
    projectId: string,
    branchId: string,
    orgId: string,
    slug: string): Promise<OrgStorageMeta> {
  const authHeaders = { Authorization: `Bearer ${env.NEON_API_KEY}` };

  // 1. Create a storage credential scoped to this org's branch.
  const credRes = await fetch(
      `${NEON_API_BASE}/projects/${projectId}/branches/${branchId}/credentials`,
      {
        method: 'POST',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scopes: ['storage:read', 'storage:write'],
          principal_type: 'user',
          name: `org-${orgId}`,
        }),
      },
  );
  if (!credRes.ok) {
    throw new Error(`Neon storage credential creation failed (${credRes.status}): ${await credRes.text()}`);
  }
  const cred = (await credRes.json()) as CredentialResponse;

  // 2. Look up this branch's S3-compatible endpoint/region.
  const storageRes = await fetch(
      `${NEON_API_BASE}/projects/${projectId}/branches/${branchId}/storage`,
      { headers: authHeaders },
  );
  if (!storageRes.ok) {
    throw new Error(`Neon storage info lookup failed (${storageRes.status}): ${await storageRes.text()}`);
  }
  const storage = (await storageRes.json()) as StorageInfoResponse;

  // 3. Create one private bucket for this org's attachments (item photos, receipts, etc.)
  //    Clerk org IDs (e.g. "org_2abc...") are already lowercase/DNS-safe, so this is a
  //    valid S3 bucket name as-is.
  const neonBucket = `org-${slug}-attachments`;

  // s3mini (not @aws-sdk/client-s3): the AWS SDK's XML response parser has an unresolved
  // upstream bug (aws/aws-sdk-js-v3#7375) where bundlers resolve its browser build, which
  // hard-references `DOMParser` - not available in the Workers runtime, so every S3 call
  // throws `ReferenceError: DOMParser is not defined`. s3mini is zero-dependency, built
  // for edge runtimes, and Cloudflare's own docs point at it for exactly this case.
  // It takes a single bucket-scoped endpoint URL rather than a separate Bucket param.
  const baseEndpoint = storage.s3_endpoint.replace(/\/+$/, '');
  const s3 = new S3mini({
    region: storage.region,
    endpoint: `${baseEndpoint}/${neonBucket}`,
    accessKeyId: cred.token_id,
    secretAccessKey: cred.s3_secret_access_key,
  });
  await s3.createBucket();

  return {
    neonBucket,
    neonStorageEndpoint: storage.s3_endpoint,
    neonStorageRegion: storage.region,
    neonStorageAccessKeyId: cred.token_id,
    neonStorageSecretAccessKey: cred.s3_secret_access_key,
  };
}