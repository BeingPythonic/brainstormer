import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { env } from "./env";
import * as schema from "./features/rooms/schema";

export type Db = NodePgDatabase<typeof schema>;

let pool: Pool | null = null;
let db: Db | null = null;

export function getPool(): Pool {
  if (pool) return pool;

  pool = new Pool({
    connectionString: env().DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000
  });

  return pool;
}

export function getDb(): Db {
  if (db) return db;

  const client = getPool();
  db = drizzle(client, { schema });
  return db;
}
