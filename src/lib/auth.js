import { betterAuth } from 'better-auth';
import { bearer } from 'better-auth/plugins';
import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

const trustedOrigins = [
  env.FRONTEND_URL,
  'https://localhost:5173',
  'http://localhost:5173',
].filter(Boolean);

export const auth = betterAuth({
  database: new Pool({
    connectionString: env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  }),
  trustedOrigins,
  plugins: [bearer()],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  advanced: {
    useSecureCookies: false,
    database: {
      joins: true,
    },
  },
});
