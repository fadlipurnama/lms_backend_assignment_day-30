/**
 * scripts/seed.js
 * Seeds: categories, courses (80 total), benefits, and 5 user accounts.
 *
 * Usage: node scripts/seed.js
 *
 * Required .env keys:
 *   SEED_ADMIN1_EMAIL, SEED_ADMIN1_PASSWORD, SEED_ADMIN1_NAME
 *   SEED_ADMIN2_EMAIL, SEED_ADMIN2_PASSWORD, SEED_ADMIN2_NAME
 *   SEED_USER1_EMAIL,  SEED_USER1_PASSWORD,  SEED_USER1_NAME
 *   SEED_USER2_EMAIL,  SEED_USER2_PASSWORD,  SEED_USER2_NAME
 *   SEED_USER3_EMAIL,  SEED_USER3_PASSWORD,  SEED_USER3_NAME
 */
import 'dotenv/config';
import postgres from 'postgres';
import { betterAuth } from 'better-auth';
import pg from 'pg';

// Course data imports
import { webDevCourses } from './data/courses-web-development.js';
import { uiUxCourses } from './data/courses-uiux.js';
import { dataAnalyticsCourses } from './data/courses-data-analytics.js';
import { devOpsCourses } from './data/courses-devops.js';
import { productAiCourses } from './data/courses-product-ai.js';

const { Pool } = pg;

function requiredEnv(key) {
  const v = process.env[key];
  if (!v) {
    console.error(`ERROR: Missing required env var: ${key}`);
    process.exit(1);
  }
  return v;
}

const DATABASE_URL = requiredEnv('DATABASE_URL');

const auth = betterAuth({
  database: new Pool({
    connectionString: DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
});

const sql = postgres(DATABASE_URL, { ssl: 'require', max: 1 });

// ----------------------------------------------------------------
// Categories
// ----------------------------------------------------------------
const CATEGORIES = [
  { name: 'Web Development', slug: 'web-development', description: 'Frontend and backend web development courses' },
  { name: 'UI/UX Design', slug: 'ui-ux-design', description: 'User interface and experience design courses' },
  { name: 'Data & Analytics', slug: 'data-analytics', description: 'Data analysis, SQL, and business intelligence' },
  { name: 'DevOps & Tools', slug: 'devops-tools', description: 'Developer tools, CI/CD, containers, and workflows' },
  { name: 'Product & AI', slug: 'product-ai', description: 'Product management, AI-assisted development' },
];

// ----------------------------------------------------------------
// Benefits
// ----------------------------------------------------------------
const BENEFITS = [
  { icon: 'globe-check', title: 'Online Material', description: 'Access a vast library of high-quality learning materials, including videos, articles, and interactive content.' },
  { icon: 'graduation-cap', title: 'Qualified Instructors', description: 'Learn from experienced professionals and industry experts who provide practical insights and guidance.' },
  { icon: 'laptop-check', title: 'Flexible Learning', description: 'Study at your own pace, anytime and anywhere, with lifetime access to all enrolled courses.' },
  { icon: 'users-round', title: 'Community Support', description: 'Connect with fellow learners, ask questions, and collaborate within an active and supportive community.' },
  { icon: 'award', title: 'Completion Certificates', description: 'Earn shareable certificates upon completing courses to showcase your skills and career milestones.' },
  { icon: 'folder-git-2', title: 'Hands-On Projects', description: 'Apply what you learn through real-world projects and exercises that build a strong portfolio.' },
];

// ----------------------------------------------------------------
// Main
// ----------------------------------------------------------------
async function main() {
  console.log('[seed] Starting...');

  // --- Categories ---
  console.log('[seed] Inserting categories...');
  const catMap = {};
  for (const cat of CATEGORIES) {
    const [row] = await sql`
      INSERT INTO categories (name, slug, description)
      VALUES (${cat.name}, ${cat.slug}, ${cat.description})
      ON CONFLICT (slug) DO UPDATE SET
        name = EXCLUDED.name,
        description = EXCLUDED.description
      RETURNING id, slug
    `;
    catMap[row.slug] = row.id;
  }
  console.log(`[seed] Categories: ${CATEGORIES.length} upserted`);

  // --- Benefits ---
  console.log('[seed] Inserting benefits...');
  await sql`DELETE FROM benefits`;
  for (const b of BENEFITS) {
    await sql`
      INSERT INTO benefits (icon, title, description)
      VALUES (${b.icon}, ${b.title}, ${b.description})
    `;
  }
  console.log(`[seed] Benefits: ${BENEFITS.length} inserted`);

  // --- Courses ---
  const courseGroups = [
    { slug: 'web-development', courses: webDevCourses },
    { slug: 'ui-ux-design', courses: uiUxCourses },
    { slug: 'data-analytics', courses: dataAnalyticsCourses },
    { slug: 'devops-tools', courses: devOpsCourses },
    { slug: 'product-ai', courses: productAiCourses },
  ];

  let totalCourses = 0;
  for (const group of courseGroups) {
    const catId = catMap[group.slug];
    console.log(`[seed] Inserting ${group.courses.length} courses for category: ${group.slug}`);

    for (const course of group.courses) {
      const curriculumJson = course.curriculum ? JSON.stringify(course.curriculum) : null;
      const reviewsJson = course.reviews ? JSON.stringify(course.reviews) : null;

      await sql`
        INSERT INTO courses (title, description, image, slug, price, rating, "reviewCount", featured, curriculum, reviews, category_id)
        VALUES (
          ${course.title},
          ${course.description ?? null},
          ${course.image ?? null},
          ${course.slug},
          ${course.price},
          ${course.rating ?? null},
          ${course.reviewCount ?? 0},
          ${course.featured ?? false},
          ${curriculumJson}::jsonb,
          ${reviewsJson}::jsonb,
          ${catId ?? null}
        )
        ON CONFLICT (slug) DO UPDATE SET
          title        = EXCLUDED.title,
          description  = EXCLUDED.description,
          image        = EXCLUDED.image,
          price        = EXCLUDED.price,
          rating       = EXCLUDED.rating,
          "reviewCount"= EXCLUDED."reviewCount",
          featured     = EXCLUDED.featured,
          curriculum   = EXCLUDED.curriculum,
          reviews      = EXCLUDED.reviews,
          category_id  = EXCLUDED.category_id,
          updated_at   = now()
      `;
      totalCourses++;
    }
  }
  console.log(`[seed] Courses: ${totalCourses} upserted`);

  // --- User accounts ---
  console.log('[seed] Creating user accounts...');

  const accounts = [
    { email: requiredEnv('SEED_ADMIN1_EMAIL'), password: requiredEnv('SEED_ADMIN1_PASSWORD'), name: requiredEnv('SEED_ADMIN1_NAME'), role: 'admin' },
    { email: requiredEnv('SEED_ADMIN2_EMAIL'), password: requiredEnv('SEED_ADMIN2_PASSWORD'), name: requiredEnv('SEED_ADMIN2_NAME'), role: 'admin' },
    { email: requiredEnv('SEED_USER1_EMAIL'), password: requiredEnv('SEED_USER1_PASSWORD'), name: requiredEnv('SEED_USER1_NAME'), role: 'user' },
    { email: requiredEnv('SEED_USER2_EMAIL'), password: requiredEnv('SEED_USER2_PASSWORD'), name: requiredEnv('SEED_USER2_NAME'), role: 'user' },
    { email: requiredEnv('SEED_USER3_EMAIL'), password: requiredEnv('SEED_USER3_PASSWORD'), name: requiredEnv('SEED_USER3_NAME'), role: 'user' },
  ];

  for (const account of accounts) {
    try {
      const result = await auth.api.signUpEmail({
        body: { email: account.email, password: account.password, name: account.name },
      });

      if (result?.user) {
        if (account.role === 'admin') {
          await sql`
            UPDATE profiles SET role = 'admin', updated_at = now()
            WHERE auth_user_id = ${result.user.id}
          `;
        }
        console.log(`[seed]  ✓ ${account.role.padEnd(5)} ${account.email}`);
      }
    } catch (err) {
      const isExisting = err.message?.includes('already exists')
        || err.message?.includes('unique')
        || err.status === 422
        || err.statusCode === 422;

      if (isExisting) {
        console.log(`[seed]  ~ skip (already exists): ${account.email}`);
      } else {
        console.error(`[seed]  ✗ ${account.email}: ${err.message}`);
      }
    }
  }

  console.log('[seed] Done.');
  await sql.end();
  process.exit(0);
}

main().catch((err) => {
  console.error('[seed] Fatal:', err);
  process.exit(1);
});
