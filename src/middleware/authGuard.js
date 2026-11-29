import { fromNodeHeaders } from 'better-auth/node';
import { auth } from '../lib/auth.js';
import sql from '../db/db.js';

/**
 * requireAuth — attaches req.user and req.session.
 * Supports both session cookie and Bearer token (Authorization header).
 * Returns 401 if no valid session.
 */
export async function requireAuth(req, res, next) {
  try {
    // Try Bearer token from Authorization header first
    const authHeader = req.headers['authorization'];
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      const session = await auth.api.getSession({
        headers: new Headers({ 
          authorization: `Bearer ${token}`,
        }),
      });

      if (session?.user) {
        req.user = session.user;
        req.session = session.session;
        return next();
      }
    }

    // Fallback to session cookie
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session || !session.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    req.user = session.user;
    req.session = session.session;
    next();
  } catch {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

/**
 * requireAdmin — must be used after requireAuth.
 * Checks profiles.role = 'admin'.
 */
export async function requireAdmin(req, res, next) {
  try {
    const [profile] = await sql`
      SELECT role FROM profiles WHERE auth_user_id = ${req.user.id}
    `;

    if (!profile || profile.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }

    req.userRole = 'admin';
    next();
  } catch (err) {
    next(err);
  }
}
