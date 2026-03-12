import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

/**
 * Middleware: verifies JWT from cookie or Authorization header.
 * Attaches decoded user payload to req.user on success.
 */
export function authenticateToken(req, res, next) {
  // Check cookie first, then fall back to Bearer token
  const token = req.cookies?.authToken || extractBearerToken(req);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (err) {
    res.clearCookie('authToken');
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired token.',
    });
  }
}

/**
 * Optional auth middleware — populates req.user if token exists,
 * but does not block the request if absent.
 */
export function optionalAuth(req, res, next) {
  const token = req.cookies?.authToken || extractBearerToken(req);

  if (token) {
    try {
      req.user = jwt.verify(token, config.jwtSecret);
    } catch {
      // Token is invalid — proceed without user context
      req.user = null;
    }
  } else {
    req.user = null;
  }

  next();
}

function extractBearerToken(req) {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  return null;
}
