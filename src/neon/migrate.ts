import { Client } from '@neondatabase/serverless';
import { SCHEMA_SQL } from '../db/schema.sql';

export async function runInitialMigration(connectionUri: string): Promise<void> {
  const client = new Client(connectionUri);
  await client.connect();
  try {
    // One multi-statement DDL string - the Postgres wire protocol (which
    // @neondatabase/serverless speaks, unlike a plain HTTP/PostgREST call) runs a
    // semicolon-separated batch like this as a single simple-query request.
    await client.query(SCHEMA_SQL);
  } finally {
    await client.end();
  }
}
