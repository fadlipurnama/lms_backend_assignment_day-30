import { betterAuth } from 'better-auth';
import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

export const auth = betterAuth({
  database: new Pool({
    connectionString: env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  }),
  trustedOrigins: [env.FRONTEND_URL],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  advanced: {
    database: {
      joins: true,
    },
  },
});
