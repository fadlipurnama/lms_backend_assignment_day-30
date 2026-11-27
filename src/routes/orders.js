import { Router } from 'express';
import { requireAuth } from '../middleware/authGuard.js';
import sql from '../db/db.js';

const router = Router();

router.use(requireAuth);

/**
 * POST /api/orders/:courseId
 * Simulate purchase — no payment gateway.
 * Prevents duplicate enrollment.
 */
router.post('/:courseId', async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId, 10);
    if (!courseId) return res.status(400).json({ error: 'Invalid course id' });

    const [course] = await sql`SELECT id, title, price FROM courses WHERE id = ${courseId}`;
    if (!course) return res.status(404).json({ error: 'Course not found' });

    // Check for existing enrollment
    const [existing] = await sql`
      SELECT id FROM orders WHERE auth_user_id = ${req.user.id} AND course_id = ${courseId}
    `;
    if (existing) return res.status(409).json({ error: 'Already enrolled in this course' });

    const [order] = await sql`
      INSERT INTO orders (auth_user_id, course_id, amount_paid, status)
      VALUES (${req.user.id}, ${courseId}, ${course.price}, 'completed')
      RETURNING id, auth_user_id, course_id, amount_paid, status, created_at
    `;

    res.status(201).json({
      ...order,
      course: { id: course.id, title: course.title, price: course.price },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/orders
 * User's own purchase history.
 */
router.get('/', async (req, res, next) => {
  try {
    const orders = await sql`
      SELECT
        o.id, o.amount_paid, o.status, o.created_at,
        c.id AS course_id, c.title, c.slug, c.image,
        cat.name AS category_name
      FROM orders o
      JOIN courses c ON c.id = o.course_id
      LEFT JOIN categories cat ON cat.id = c.category_id
      WHERE o.auth_user_id = ${req.user.id}
      ORDER BY o.created_at DESC
    `;
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/orders/check/:courseId
 * Check if current user is enrolled in a course.
 */
router.get('/check/:courseId', async (req, res, next) => {
  try {
    const courseId = parseInt(req.params.courseId, 10);
    const [order] = await sql`
      SELECT id FROM orders WHERE auth_user_id = ${req.user.id} AND course_id = ${courseId}
    `;
    res.json({ enrolled: !!order });
  } catch (err) {
    next(err);
  }
});

export default router;
