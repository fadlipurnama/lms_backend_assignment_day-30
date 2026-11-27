/**
 * scripts/migrate.js
 * Runs migration.sql against the Neon database.
 *
 * Usage: node scripts/migrate.js
 */
import 'dotenv/config';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { join, dirname } from 'path';
import postgres from 'postgres';

const __dir = dirname(fileURLToPath(import.meta.url));
const migrationPath = join(__dir, 'migration.sql');

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error('ERROR: DATABASE_URL is not set in .env');
    process.exit(1);
  }

  const sql = postgres(databaseUrl, { ssl: 'require', max: 1 });

  try {
    console.log('[migrate] Running migration.sql ...');
    const migrationSql = readFileSync(migrationPath, 'utf8');
    await sql.unsafe(migrationSql);
    console.log('[migrate] Done.');
  } catch (err) {
    console.error('[migrate] Failed:', err.message || err.code || err);
    console.error('[migrate] Full error:', err);
    process.exit(1);
  } finally {
    await sql.end();
  }
}

main();
