import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authGuard.js';
import { validate } from '../middleware/validate.js';
import sql from '../db/db.js';
import { z } from 'zod';

const router = Router();

const CourseSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  image: z.string().max(500).optional(),
  slug: z.string().min(1).max(220).regex(/^[a-z0-9-]+$/),
  price: z.number().nonnegative().default(0),
  rating: z.number().min(0).max(5).optional(),
  review_count: z.number().int().nonnegative().optional(),
  featured: z.boolean().default(false),
  curriculum: z.record(z.unknown()).optional(),
  reviews: z.array(z.record(z.unknown())).optional(),
  category_id: z.number().int().positive().nullable().optional(),
});

const UpdateCourseSchema = CourseSchema.partial();

const CourseQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().max(200).optional(),
  category_id: z.coerce.number().int().positive().optional(),
  category: z.string().max(100).optional(),
  featured: z.enum(['true', 'false']).optional(),
  min_price: z.coerce.number().nonnegative().optional(),
  max_price: z.coerce.number().nonnegative().optional(),
  sort: z.enum(['price_asc', 'price_desc', 'rating_desc', 'newest', 'title_asc']).default('newest'),
});

/** GET /api/courses — public, with filters */
router.get('/', validate(CourseQuerySchema, 'query'), async (req, res, next) => {
  try {
    const { page, limit, search, category_id, category, featured, min_price, max_price, sort } = req.query;
    const offset = (page - 1) * limit;

    // Build WHERE fragments
    const conditions = [];
    if (search) conditions.push(sql`(c.title ILIKE ${'%' + search + '%'} OR c.description ILIKE ${'%' + search + '%'})`);
    if (category_id) conditions.push(sql`c.category_id = ${category_id}`);
    if (category) conditions.push(sql`cat.name ILIKE ${'%' + category + '%'}`);
    if (featured === 'true') conditions.push(sql`c.featured = true`);
    if (featured === 'false') conditions.push(sql`c.featured = false`);
    if (min_price !== undefined) conditions.push(sql`c.price >= ${min_price}`);
    if (max_price !== undefined) conditions.push(sql`c.price <= ${max_price}`);

    const where = conditions.length
      ? sql`WHERE ${conditions.reduce((a, b) => sql`${a} AND ${b}`)}`
      : sql``;

    const orderMap = {
      price_asc: sql`c.price ASC`,
      price_desc: sql`c.price DESC`,
      rating_desc: sql`c.rating DESC NULLS LAST`,
      newest: sql`c.id DESC`,
      title_asc: sql`c.title ASC`,
    };
    const orderBy = orderMap[sort] || orderMap.newest;

    const courses = await sql`
      SELECT
        c.id, c.title, c.description, c.image, c.slug,
        c.price, c.rating, c."reviewCount" AS review_count,
        c.featured, c.curriculum, c.reviews, c.category_id,
        c.created_at, c.updated_at,
        cat.name AS category_name, cat.slug AS category_slug
      FROM courses c
      LEFT JOIN categories cat ON cat.id = c.category_id
      ${where}
      ORDER BY ${orderBy}
      LIMIT ${limit} OFFSET ${offset}
    `;

    const [{ count }] = await sql`
      SELECT COUNT(*) FROM courses c
      LEFT JOIN categories cat ON cat.id = c.category_id
      ${where}
    `;

    res.json({
      data: courses,
      meta: { total: parseInt(count), page, limit, pages: Math.ceil(count / limit) },
    });
  } catch (err) {
    next(err);
  }
});

/** GET /api/courses/:slug — public, by slug */
router.get('/:slug', async (req, res, next) => {
  try {
    const [course] = await sql`
      SELECT
        c.id, c.title, c.description, c.image, c.slug,
        c.price, c.rating, c."reviewCount" AS review_count,
        c.featured, c.curriculum, c.reviews, c.category_id,
        c.created_at, c.updated_at,
        cat.name AS category_name, cat.slug AS category_slug
      FROM courses c
      LEFT JOIN categories cat ON cat.id = c.category_id
      WHERE c.slug = ${req.params.slug}
    `;
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
});

/** POST /api/courses — admin only */
router.post('/', requireAuth, requireAdmin, validate(CourseSchema), async (req, res, next) => {
  try {
    const { title, description, image, slug, price, rating, review_count, featured, curriculum, reviews, category_id } = req.body;

    const [course] = await sql`
      INSERT INTO courses (title, description, image, slug, price, rating, "reviewCount", featured, curriculum, reviews, category_id)
      VALUES (
        ${title}, ${description ?? null}, ${image ?? null}, ${slug},
        ${price}, ${rating ?? null}, ${review_count ?? 0}, ${featured},
        ${curriculum ? sql.json(curriculum) : null},
        ${reviews ? sql.json(reviews) : null},
        ${category_id ?? null}
      )
      RETURNING *
    `;
    res.status(201).json(course);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Slug already exists' });
    next(err);
  }
});

/** PATCH /api/courses/:id — admin only */
router.patch('/:id', requireAuth, requireAdmin, validate(UpdateCourseSchema), async (req, res, next) => {
  try {
    const { title, description, image, slug, price, rating, review_count, featured, curriculum, reviews, category_id } = req.body;

    const [course] = await sql`
      UPDATE courses
      SET
        title        = COALESCE(${title ?? null}, title),
        description  = COALESCE(${description ?? null}, description),
        image        = COALESCE(${image ?? null}, image),
        slug         = COALESCE(${slug ?? null}, slug),
        price        = COALESCE(${price ?? null}, price),
        rating       = COALESCE(${rating ?? null}, rating),
        "reviewCount"= COALESCE(${review_count ?? null}, "reviewCount"),
        featured     = COALESCE(${featured ?? null}, featured),
        curriculum   = COALESCE(${curriculum ? sql.json(curriculum) : null}, curriculum),
        reviews      = COALESCE(${reviews ? sql.json(reviews) : null}, reviews),
        category_id  = COALESCE(${category_id ?? null}, category_id),
        updated_at   = now()
      WHERE id = ${req.params.id}
      RETURNING *
    `;
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Slug already exists' });
    next(err);
  }
});

/** DELETE /api/courses/:id — admin only */
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const [course] = await sql`DELETE FROM courses WHERE id = ${req.params.id} RETURNING id`;
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
