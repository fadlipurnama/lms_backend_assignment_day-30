import 'dotenv/config';
import postgres from 'postgres';

const sql = postgres(process.env.DATABASE_URL, { ssl: 'require', max: 1 });
const rows = await sql`SELECT slug, image FROM courses WHERE image LIKE 'https://res.cloudinary%' LIMIT 5`;
rows.forEach(r => console.log(r.slug, '\n', r.image, '\n'));
await sql.end();
