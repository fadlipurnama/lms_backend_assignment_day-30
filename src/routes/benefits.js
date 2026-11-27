import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authGuard.js';
import { validate } from '../middleware/validate.js';
import sql from '../db/db.js';
import { z } from 'zod';

const router = Router();

const BenefitSchema = z.object({
  icon: z.string().min(1).max(100),
  title: z.string().min(1).max(150),
  description: z.string().max(500),
});

const UpdateBenefitSchema = BenefitSchema.partial();

/** GET /api/benefits — public */
router.get('/', async (_req, res, next) => {
  try {
    const benefits = await sql`SELECT id, icon, title, description FROM benefits ORDER BY id`;
    res.json(benefits);
  } catch (err) {
    next(err);
  }
});

/** GET /api/benefits/:id — public */
router.get('/:id', async (req, res, next) => {
  try {
    const [b] = await sql`SELECT id, icon, title, description FROM benefits WHERE id = ${req.params.id}`;
    if (!b) return res.status(404).json({ error: 'Benefit not found' });
    res.json(b);
  } catch (err) {
    next(err);
  }
});

/** POST /api/benefits — admin only */
router.post('/', requireAuth, requireAdmin, validate(BenefitSchema), async (req, res, next) => {
  try {
    const { icon, title, description } = req.body;
    const [b] = await sql`
      INSERT INTO benefits (icon, title, description) VALUES (${icon}, ${title}, ${description})
      RETURNING id, icon, title, description
    `;
    res.status(201).json(b);
  } catch (err) {
    next(err);
  }
});

/** PATCH /api/benefits/:id — admin only */
router.patch('/:id', requireAuth, requireAdmin, validate(UpdateBenefitSchema), async (req, res, next) => {
  try {
    const { icon, title, description } = req.body;
    const [b] = await sql`
      UPDATE benefits
      SET
        icon        = COALESCE(${icon ?? null}, icon),
        title       = COALESCE(${title ?? null}, title),
        description = COALESCE(${description ?? null}, description)
      WHERE id = ${req.params.id}
      RETURNING id, icon, title, description
    `;
    if (!b) return res.status(404).json({ error: 'Benefit not found' });
    res.json(b);
  } catch (err) {
    next(err);
  }
});

/** DELETE /api/benefits/:id — admin only */
router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const [b] = await sql`DELETE FROM benefits WHERE id = ${req.params.id} RETURNING id`;
    if (!b) return res.status(404).json({ error: 'Benefit not found' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
