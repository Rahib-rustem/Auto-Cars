import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";
import { Pool, PoolClient } from "pg";

let pool: Pool | null = null;

interface DbSecret {
  username: string;
  password: string;
  host: string;
  port: number;
  dbname: string;
}

async function getDbCredentials(): Promise<DbSecret> {
  const secretArn = process.env.DB_SECRET_ARN!;
  const client = new SecretsManagerClient({
    region: process.env.AWS_REGION ?? "eu-central-1",
  });
  const response = await client.send(
    new GetSecretValueCommand({ SecretId: secretArn })
  );
  return JSON.parse(response.SecretString!) as DbSecret;
}

export async function getPool(): Promise<Pool> {
  if (pool) return pool;

  const creds = await getDbCredentials();

  pool = new Pool({
    host: process.env.DB_HOST ?? creds.host,
    port: Number(process.env.DB_PORT ?? creds.port),
    database: process.env.DB_NAME ?? creds.dbname,
    user: creds.username,
    password: creds.password,
    max: 5, // keep small for Lambda
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    ssl: { rejectUnauthorized: false },
  });

  return pool;
}

export async function query<T = Record<string, unknown>>(
  sql: string,
  params?: unknown[]
): Promise<T[]> {
  const db = await getPool();
  const result = await db.query(sql, params);
  return result.rows as T[];
}

export async function queryOne<T = Record<string, unknown>>(
  sql: string,
  params?: unknown[]
): Promise<T | null> {
  const rows = await query<T>(sql, params);
  return rows[0] ?? null;
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  const db = await getPool();
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
