import { Router } from 'express';
import { requireAuth } from '../middleware/authGuard.js';
import sql from '../db/db.js';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';

const router = Router();

/**
 * GET /api/me
 * Returns current user + profile.
 */
router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const [profile] = await sql`
      SELECT id, auth_user_id, full_name, avatar_url, bio, job_title, role, created_at, updated_at
      FROM profiles
      WHERE auth_user_id = ${req.user.id}
    `;

    res.json({
      id: req.user.id,
      email: req.user.email,
      profile: profile || null,
    });
  } catch (err) {
    next(err);
  }
});

const UpdateProfileSchema = z.object({
  full_name: z.string().min(1).max(100).optional(),
  avatar_url: z.string().url().max(500).or(z.literal('')).optional(),
  bio: z.string().max(500).optional(),
  job_title: z.string().max(100).optional(),
});

/**
 * PATCH /api/profile
 * Update own profile.
 */
router.patch('/profile', requireAuth, validate(UpdateProfileSchema), async (req, res, next) => {
  try {
    const { full_name, avatar_url, bio, job_title } = req.body;

    const [updated] = await sql`
      UPDATE profiles
      SET
        full_name  = COALESCE(${full_name ?? null}, full_name),
        avatar_url = COALESCE(${avatar_url ?? null}, avatar_url),
        bio        = COALESCE(${bio ?? null}, bio),
        job_title  = COALESCE(${job_title ?? null}, job_title),
        updated_at = now()
      WHERE auth_user_id = ${req.user.id}
      RETURNING id, auth_user_id, full_name, avatar_url, bio, job_title, role, created_at, updated_at
    `;

    if (!updated) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

export default router;
