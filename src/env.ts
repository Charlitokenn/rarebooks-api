//Interface for environment variables
export interface Env {
  CLERK_SECRET_KEY: string;
  CLERK_WEBHOOK_SECRET: string;
  NEON_API_KEY: string;
  ORG_META_CACHE: KVNamespace;
}
