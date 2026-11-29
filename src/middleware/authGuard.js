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
    console.log('[requireAuth] headers:', JSON.stringify({
      authorization: req.headers['authorization'],
      cookie: req.headers['cookie'],
    }));

    const headers = new Headers();
    if (req.headers['authorization']) {
      headers.set('authorization', req.headers['authorization']);
    }
    if (req.headers['cookie']) {
      headers.set('cookie', req.headers['cookie']);
    }

    const session = await auth.api.getSession({ headers });

    console.log('[requireAuth] session:', session ? 'found' : 'null');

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
