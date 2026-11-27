import { Router } from 'express';
import { requireAuth } from '../middleware/authGuard.js';
import sql from '../db/db.js';

const router = Router();

// All wishlist routes require auth
router.use(requireAuth);

/** GET /api/wishlist — user's own wishlist */
router.get('/', async (req, res, next) => {
  try {
    const items = await sql`
      SELECT
        w.id, w.created_at,
        c.id AS course_id, c.title, c.slug, c.image, c.price,
        c.rating, c."reviewCount" AS review_count, c.featured,
        cat.name AS category_name
      FROM wishlists w
      JOIN courses c ON c.id = w.course_id
      LEFT JOIN categories cat ON cat.id = c.category_id
      WHERE w.auth_user_id = ${req.user.id}
      ORDER BY w.created_at DESC
    `;
    res.json(items);
  } catch (err) {
    next(err);
  }
});

/** POST /api/wishlist/:courseId — add to wishlist */
router.post('/:courseId', async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId, 10);
    if (!courseId) return res.status(400).json({ error: 'Invalid course id' });

    // Check course exists
    const [course] = await sql`SELECT id FROM courses WHERE id = ${courseId}`;
    if (!course) return res.status(404).json({ error: 'Course not found' });

    // Upsert — ignore if already wishlisted
    const [item] = await sql`
      INSERT INTO wishlists (auth_user_id, course_id)
      VALUES (${req.user.id}, ${courseId})
      ON CONFLICT (auth_user_id, course_id) DO NOTHING
      RETURNING id, auth_user_id, course_id, created_at
    `;

    if (!item) {
      return res.status(409).json({ error: 'Course already in wishlist' });
    }

    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

/** DELETE /api/wishlist/:courseId — remove from wishlist */
router.delete('/:courseId', async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId, 10);
    if (!courseId) return res.status(400).json({ error: 'Invalid course id' });

    const [item] = await sql`
      DELETE FROM wishlists
      WHERE auth_user_id = ${req.user.id} AND course_id = ${courseId}
      RETURNING id
    `;

    if (!item) return res.status(404).json({ error: 'Not in wishlist' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
