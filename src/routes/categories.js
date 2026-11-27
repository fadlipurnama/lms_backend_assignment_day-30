import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authGuard.js';
import { validate } from '../middleware/validate.js';
import sql from '../db/db.js';
import { z } from 'zod';

const router = Router();

const CategorySchema = z.object({
  name: z.string().min(1).max(100),
  slug: z.string().min(1).max(120).regex(/^[a-z0-9-]+$/, 'slug must be lowercase letters, numbers, hyphens'),
  description: z.string().max(500).optional(),
});

const UpdateCategorySchema = CategorySchema.partial();

/** GET /api/categories — public */
router.get('/', async (_req, res, next) => {
  try {
    const categories = await sql`
      SELECT id, name, slug, description, created_at FROM categories ORDER BY name
    `;
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

/** GET /api/categories/:id — public */
router.get('/:id', async (req, res, next) => {
  try {
    const [cat] = await sql`
      SELECT id, name, slug, description, created_at FROM categories WHERE id = ${req.params.id}
    `;
    if (!cat) return res.status(404).json({ error: 'Category not found' });
    res.json(cat);
  } catch (err) {
    next(err);
  }
});

/** POST /api/categories — admin only */
router.post('/', requireAuth, requireAdmin, validate(CategorySchema), async (req, res, next) => {
  try {
    const { name, slug, description } = req.body;
    const [cat] = await sql`
      INSERT INTO categories (name, slug, description)
      VALUES (${name}, ${slug}, ${description ?? null})
      RETURNING id, name, slug, description, created_at
    `;
    res.status(201).json(cat);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Category name or slug already exists' });
    next(err);
  }
});

/** PATCH /api/categories/:id — admin only */
router.patch('/:id', requireAuth, requireAdmin, validate(UpdateCategorySchema), async (req, res, next) => {
  try {
    const { name, slug, description } = req.body;
    const [cat] = await sql`
      UPDATE categories
      SET
        name        = COALESCE(${name ?? null}, name),
        slug        = COALESCE(${slug ?? null}, slug),
        description = COALESCE(${description ?? null}, description),
        updated_at  = now()
      WHERE id = ${req.params.id}
      RETURNING id, name, slug, description, created_at, updated_at
    `;
    if (!cat) return res.status(404).json({ error: 'Category not found' });
    res.json(cat);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'Category name or slug already exists' });
    next(err);
  }
});

/** DELETE /api/categories/:id — admin only */
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const [cat] = await sql`
      DELETE FROM categories WHERE id = ${req.params.id} RETURNING id
    `;
    if (!cat) return res.status(404).json({ error: 'Category not found' });
    res.status(204).send();
  } catch (err) {
    if (err.code === '23503') return res.status(409).json({ error: 'Category is in use by courses' });
    next(err);
  }
});

export default router;
