import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';

export const protectedRouter = Router();

// All routes in this router require a valid JWT
protectedRouter.use(authenticateToken);

/**
 * GET /api/protected/dashboard
 * Returns a personalised dashboard payload for the authenticated user.
 */
protectedRouter.get('/dashboard', (req, res) => {
  return res.json({
    success: true,
    message: `Welcome back, ${req.user.username}!`,
    data: {
      userId: req.user.id,
      username: req.user.username,
      serverTime: new Date().toISOString(),
      stats: {
        sessionsToday: Math.floor(Math.random() * 10) + 1,
        lastLogin: new Date(Date.now() - 86_400_000).toISOString(),
      },
    },
  });
});

/**
 * GET /api/protected/profile
 * Returns the authenticated user's profile data.
 */
protectedRouter.get('/profile', (req, res) => {
  return res.json({
    success: true,
    user: {
      id: req.user.id,
      username: req.user.username,
      tokenIssuedAt: new Date(req.user.iat * 1000).toISOString(),
      tokenExpiresAt: new Date(req.user.exp * 1000).toISOString(),
    },
  });
});
