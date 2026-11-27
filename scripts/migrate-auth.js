/**
 * scripts/migrate-auth.js
 * Membuat tabel Better Auth (user, session, account, verification)
 * menggunakan API programatik — tidak perlu CLI.
 *
 * Usage: node scripts/migrate-auth.js
 */
import 'dotenv/config';
import { betterAuth } from 'better-auth';
import pg from 'pg';

const { Pool } = pg;

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('ERROR: DATABASE_URL tidak ada di .env');
    process.exit(1);
  }

  const auth = betterAuth({
    database: new Pool({
      connectionString: databaseUrl,
      ssl: { rejectUnauthorized: false },
    }),
    emailAndPassword: { enabled: true },
  });

  try {
    console.log('[migrate-auth] Membuat tabel Better Auth...');
    // $Enums.generateSchema / db.migrate adalah internal API Better Auth
    await auth.db.migrate();
    console.log('[migrate-auth] Done.');
  } catch (err) {
    console.error('[migrate-auth] Gagal:', err.message || err);
    process.exit(1);
  }

  process.exit(0);
}

main();
