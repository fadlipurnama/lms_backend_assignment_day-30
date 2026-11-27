import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authGuard.js';
import { validate } from '../middleware/validate.js';
import { auth } from '../lib/auth.js';
import sql from '../db/db.js';
import { z } from 'zod';

const router = Router();

// All routes require auth + admin
router.use(requireAuth, requireAdmin);

/**
 * GET /api/admin/users
 * List all users with their profiles.
 */
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1', 10));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || '20', 10)));
    const offset = (page - 1) * limit;

    const users = await sql`
      SELECT
        u.id,
        u.email,
        u.created_at,
        p.full_name,
        p.avatar_url,
        p.bio,
        p.job_title,
        p.role
      FROM "user" u
      LEFT JOIN profiles p ON p.auth_user_id = u.id
      ORDER BY u.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const [{ count }] = await sql`SELECT COUNT(*) FROM "user"`;

    res.json({
      data: users,
      meta: { total: parseInt(count), page, limit },
    });
  } catch (err) {
    next(err);
  }
});

const CreateUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  full_name: z.string().min(1).max(100),
  role: z.enum(['user', 'admin']).default('user'),
});

/**
 * POST /api/admin/users
 * Create a new user via Better Auth API.
 */
router.post('/', validate(CreateUserSchema), async (req, res, next) => {
  try {
    const { email, password, full_name, role } = req.body;

    // Create user through Better Auth
    const result = await auth.api.signUpEmail({
      body: { email, password, name: full_name },
    });

    if (!result?.user) {
      return res.status(400).json({ error: 'Failed to create user' });
    }

    // Update role in profiles
    if (role === 'admin') {
      await sql`
        UPDATE profiles SET role = 'admin', updated_at = now()
        WHERE auth_user_id = ${result.user.id}
      `;
    }

    const [profile] = await sql`
      SELECT id, auth_user_id, full_name, avatar_url, role, created_at
      FROM profiles WHERE auth_user_id = ${result.user.id}
    `;

    res.status(201).json({
      id: result.user.id,
      email: result.user.email,
      profile,
    });
  } catch (err) {
    if (err.message?.includes('already exists') || err.message?.includes('unique')) {
      return res.status(409).json({ error: 'Email already in use' });
    }
    next(err);
  }
});

const UpdateUserSchema = z.object({
  full_name: z.string().min(1).max(100).optional(),
  avatar_url: z.string().url().max(500).or(z.literal('')).optional(),
  bio: z.string().max(500).optional(),
  job_title: z.string().max(100).optional(),
  role: z.enum(['user', 'admin']).optional(),
});

/**
 * PATCH /api/admin/users/:id
 * Update a user's profile and/or role.
 */
router.patch('/:id', validate(UpdateUserSchema), async (req, res, next) => {
  try {
    const { id } = req.params;
    const { full_name, avatar_url, bio, job_title, role } = req.body;

    // Can't demote yourself
    if (role === 'user' && id === req.user.id) {
      return res.status(400).json({ error: 'Cannot change your own role' });
    }

    // Guard: can't remove last admin
    if (role === 'user') {
      const [{ count }] = await sql`
        SELECT COUNT(*) FROM profiles WHERE role = 'admin'
      `;
      if (parseInt(count) <= 1) {
        return res.status(400).json({ error: 'Cannot remove the last admin' });
      }
    }

    const [updated] = await sql`
      UPDATE profiles
      SET
        full_name  = COALESCE(${full_name ?? null}, full_name),
        avatar_url = COALESCE(${avatar_url ?? null}, avatar_url),
        bio        = COALESCE(${bio ?? null}, bio),
        job_title  = COALESCE(${job_title ?? null}, job_title),
        role       = COALESCE(${role ?? null}, role),
        updated_at = now()
      WHERE auth_user_id = ${id}
      RETURNING id, auth_user_id, full_name, avatar_url, bio, job_title, role, created_at, updated_at
    `;

    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/admin/users/:id
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Can't delete yourself
    if (id === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    // Guard: can't delete last admin
    const [profile] = await sql`SELECT role FROM profiles WHERE auth_user_id = ${id}`;
    if (!profile) return res.status(404).json({ error: 'User not found' });

    if (profile.role === 'admin') {
      const [{ count }] = await sql`SELECT COUNT(*) FROM profiles WHERE role = 'admin'`;
      if (parseInt(count) <= 1) {
        return res.status(400).json({ error: 'Cannot delete the last admin' });
      }
    }

    // Delete user via Better Auth
    await auth.api.deleteUser({
      body: { userId: id },
    });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
