import { Pool } from '@neondatabase/serverless';
import type { PoolClient } from '@neondatabase/serverless';

type UnknownMap = Record<string, unknown>;

export interface GetAllOptions {
  fields?: string[];
  filters?: Record<string, unknown>;
  offset?: number;
  limit?: number;
  orderBy?: string;
  order?: 'asc' | 'desc';
}

/**
 * Validates SQL identifiers (table/schema names, column names) to prevent SQL injection.
 * Allows alphanumeric characters, underscores, and spaces (fyo uses spaces in field names).
 */
export function validateIdentifier(identifier: string): boolean {
  return /^[a-zA-Z0-9_ ]+$/.test(identifier);
}

// Translates fyo's QueryFilter shape (utils/db/types.ts in the rarebooks repo) into a
// parameterized WHERE clause. fyo filters look like: { status: 'Unpaid' },
// { amount: ['>', 100] }, { name: ['in', ['a', 'b']] }, { name: ['like', '%foo%'] }
function buildWhere(filters: Record<string, unknown> | undefined, startIdx: number) {
  const clauses: string[] = [];
  const values: unknown[] = [];
  let i = startIdx;

  for (const [field, condition] of Object.entries(filters ?? {})) {
    if (!validateIdentifier(field)) {
      throw new Error(`Invalid filter field identifier: ${field}`);
    }
    if (!Array.isArray(condition)) {
      clauses.push(`"${field}" = $${i++}`);
      values.push(condition);
      continue;
    }
    const [operator, value] = condition as [string, unknown];
    switch (operator) {
      case '>':
      case '>=':
      case '<':
      case '<=':
      case '!=':
        clauses.push(`"${field}" ${operator} $${i++}`);
        values.push(value);
        break;
      case 'like':
        // fyo's % wildcards pass straight through to Postgres' ILIKE syntax unchanged.
        clauses.push(`"${field}" ilike $${i++}`);
        values.push(value);
        break;
      case 'in':
        clauses.push(`"${field}" = any($${i++})`);
        values.push(value);
        break;
      case 'not in':
        clauses.push(`"${field}" != all($${i++})`);
        values.push(value);
        break;
      default:
        clauses.push(`"${field}" = $${i++}`);
        values.push(value);
    }
  }

  return { where: clauses.length ? `where ${clauses.join(' and ')}` : '', values };
}

/**
 * A thin wrapper handed into transaction() callbacks. Runs each query against the single
 * held connection (not a fresh Pool connection per call), so everything stays inside one
 * BEGIN/COMMIT block. Deliberately duplicates PgDatabase's insert/update SQL-building rather
 * than sharing it, to keep this class trivial to reason about inside a transaction.
 */
export class PgTransaction {
  constructor(private client: PoolClient) {}

  async insert(schemaName: string, fieldValueMap: UnknownMap): Promise<UnknownMap> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    const cols = Object.keys(fieldValueMap);
    for (const col of cols) {
      if (!validateIdentifier(col)) {
        throw new Error(`Invalid column identifier: ${col}`);
      }
    }
    const placeholders = cols.map((_, i) => `$${i + 1}`);
    const { rows } = await this.client.query(
      `insert into "${schemaName}" (${cols.map((c) => `"${c}"`).join(',')})
       values (${placeholders.join(',')}) returning *`,
      Object.values(fieldValueMap),
    );
    return rows[0];
  }

  async update(schemaName: string, fieldValueMap: UnknownMap): Promise<void> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    const { name, ...rest } = fieldValueMap as { name: string; [k: string]: unknown };
    const cols = Object.keys(rest);
    for (const col of cols) {
      if (!validateIdentifier(col)) {
        throw new Error(`Invalid column identifier: ${col}`);
      }
    }
    const setClause = cols.map((c, i) => `"${c}" = $${i + 2}`).join(',');
    await this.client.query(
      `update "${schemaName}" set ${setClause} where "name" = $1`,
      [name, ...Object.values(rest)],
    );
  }

  query(sql: string, values?: unknown[]) {
    return this.client.query(sql, values);
  }
}

export class PgDatabase {
  private pool: Pool;

  constructor(connectionUri: string) {
    this.pool = new Pool({ connectionString: connectionUri });
  }

  async insert(schemaName: string, fieldValueMap: UnknownMap): Promise<UnknownMap> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    const cols = Object.keys(fieldValueMap);
    for (const col of cols) {
      if (!validateIdentifier(col)) {
        throw new Error(`Invalid column identifier: ${col}`);
      }
    }
    const placeholders = cols.map((_, i) => `$${i + 1}`);
    const { rows } = await this.pool.query(
      `insert into "${schemaName}" (${cols.map((c) => `"${c}"`).join(',')})
       values (${placeholders.join(',')}) returning *`,
      Object.values(fieldValueMap),
    );
    return rows[0];
  }

  async get(schemaName: string, name: string, fields?: string | string[]): Promise<UnknownMap> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    if (Array.isArray(fields)) {
      for (const field of fields) {
        if (!validateIdentifier(field)) {
          throw new Error(`Invalid field identifier: ${field}`);
        }
      }
    }
    const select = Array.isArray(fields) ? fields.map((f) => `"${f}"`).join(',') : '*';
    const { rows } = await this.pool.query(
      `select ${select} from "${schemaName}" where "name" = $1`,
      [name],
    );
    return rows[0];
  }

  async getAll(schemaName: string, options: GetAllOptions = {}): Promise<UnknownMap[]> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    if (options.fields) {
      for (const field of options.fields) {
        if (!validateIdentifier(field)) {
          throw new Error(`Invalid field identifier: ${field}`);
        }
      }
    }
    if (options.orderBy && !validateIdentifier(options.orderBy)) {
      throw new Error(`Invalid orderBy identifier: ${options.orderBy}`);
    }
    const select = options.fields?.map((f) => `"${f}"`).join(',') ?? '*';
    const { where, values } = buildWhere(options.filters, 1);
    let sql = `select ${select} from "${schemaName}" ${where}`;
    if (options.orderBy) sql += ` order by "${options.orderBy}" ${options.order ?? 'asc'}`;
    if (options.limit != null) sql += ` limit ${Number(options.limit)}`;
    if (options.offset != null) sql += ` offset ${Number(options.offset)}`;
    const { rows } = await this.pool.query(sql, values);
    return rows;
  }

  async update(schemaName: string, fieldValueMap: UnknownMap): Promise<void> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    const { name, ...rest } = fieldValueMap as { name: string; [k: string]: unknown };
    const cols = Object.keys(rest);
    for (const col of cols) {
      if (!validateIdentifier(col)) {
        throw new Error(`Invalid column identifier: ${col}`);
      }
    }
    const setClause = cols.map((c, i) => `"${c}" = $${i + 2}`).join(',');
    await this.pool.query(
      `update "${schemaName}" set ${setClause} where "name" = $1`,
      [name, ...Object.values(rest)],
    );
  }

  async delete(schemaName: string, name: string): Promise<void> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    await this.pool.query(`delete from "${schemaName}" where "name" = $1`, [name]);
  }

  async deleteAll(schemaName: string, filters: Record<string, unknown>): Promise<number> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    const { where, values } = buildWhere(filters, 1);
    const { rowCount } = await this.pool.query(`delete from "${schemaName}" ${where}`, values);
    return rowCount ?? 0;
  }

  async exists(schemaName: string, name?: string): Promise<boolean> {
    const sql = name
      ? `select 1 from "${schemaName}" where "name" = $1 limit 1`
      : `select 1 from "${schemaName}" limit 1`;
    const { rows } = await this.pool.query(sql, name ? [name] : []);
    return rows.length > 0;
  }

  async rename(schemaName: string, oldName: string, newName: string): Promise<void> {
    if (!validateIdentifier(schemaName)) {
      throw new Error(`Invalid schema identifier: ${schemaName}`);
    }
    await this.pool.query(
      `update "${schemaName}" set "name" = $1 where "name" = $2`,
      [newName, oldName],
    );
  }

  async getSingleValues(
    ...fieldnames: ({ fieldname: string; parent?: string } | string)[]
  ): Promise<{ fieldname: string; parent: string; value: unknown }[]> {
    const results: { fieldname: string; parent: string; value: unknown }[] = [];
    for (const f of fieldnames) {
      const fieldname = typeof f === 'string' ? f : f.fieldname;
      const parent = typeof f === 'string' ? 'SystemSettings' : (f.parent ?? 'SystemSettings');
      // Single doctypes store exactly one row, keyed by their own schema name - see the
      // schema generator's explicit `name` column injection for isSingle schemas.
      const row = await this.get(parent, parent);
      results.push({ fieldname, parent, value: row?.[fieldname] });
    }
    return results;
  }

  /**
   * Real Postgres transaction for multi-table writes (Sales Invoice + GL Entry + stock
   * ledger, etc.) - the desktop app never had this since better-sqlite3 + single-user meant
   * it didn't matter. It matters now with concurrent users hitting the same org's database.
   * Wiring this into models/Transactional's actual submit-time code paths is a follow-up
   * step once that layer is being ported, not something to guess at from schema files alone.
   */
  async transaction<T>(fn: (trx: PgTransaction) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const result = await fn(new PgTransaction(client));
      await client.query('COMMIT');
      return result;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
