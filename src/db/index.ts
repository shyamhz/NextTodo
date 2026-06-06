import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Standard connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://pg:pg@localhost:5432/pg',
});

export const db = drizzle(pool, { schema });
export { schema };
