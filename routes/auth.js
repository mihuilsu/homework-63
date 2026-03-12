import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { userStore } from '../config/userStore.js';

export const authRouter = Router();

/**
 * POST /api/auth/register
 * Body: { username: string, password: string }
 * Registers a new user and returns a signed JWT in a httpOnly cookie.
 */
authRouter.post('/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required.',
    });
  }

  if (username.length < 3 || username.length > 30) {
    return res.status(400).json({
      success: false,
      message: 'Username must be between 3 and 30 characters.',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters.',
    });
  }

  const { user, error } = await userStore.create(username, password);

  if (error) {
    return res.status(409).json({ success: false, message: error });
  }

  const token = signToken(user);
  res.cookie('authToken', token, config.cookieOptions);

  return res.status(201).json({
    success: true,
    message: 'User registered successfully.',
    user,
  });
});

/**
 * POST /api/auth/login
 * Body: { username: string, password: string }
 * Authenticates a user and sets a JWT in a httpOnly cookie.
 */
authRouter.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required.',
    });
  }

  const { user, error } = await userStore.verify(username, password);

  if (error) {
    return res.status(401).json({ success: false, message: error });
  }

  const token = signToken(user);
  res.cookie('authToken', token, config.cookieOptions);

  return res.json({
    success: true,
    message: 'Logged in successfully.',
    user,
  });
});

/**
 * POST /api/auth/logout
 * Clears the authentication cookie.
 */
authRouter.post('/logout', (req, res) => {
  res.clearCookie('authToken');
  return res.json({ success: true, message: 'Logged out successfully.' });
});

/**
 * GET /api/auth/me
 * Returns the currently authenticated user's profile.
 * Protected — requires a valid JWT.
 */
authRouter.get('/me', (req, res) => {
  const token = req.cookies?.authToken;

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authenticated.' });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    return res.json({ success: true, user: decoded });
  } catch {
    return res.status(403).json({ success: false, message: 'Invalid token.' });
  }
});

/** Helper: sign a JWT for the given user payload */
function signToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}
