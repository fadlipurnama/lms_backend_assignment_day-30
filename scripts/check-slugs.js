import 'dotenv/config';
import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL, { ssl: 'require', max: 1 });
const rows = await sql`SELECT slug, LEFT(image, 50) as image FROM courses ORDER BY slug`;
rows.forEach(r => console.log(r.slug, '|', r.image));
console.log('\nTotal:', rows.length);
await sql.end();
