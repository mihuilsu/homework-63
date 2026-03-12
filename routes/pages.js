import { Router } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { optionalAuth } from '../middleware/auth.js';

export const pageRouter = Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Helper: returns the absolute path to an EJS view.
 * This is required because Express only auto-resolves the default
 * template engine (PUG). For EJS we must pass the full path.
 */
const ejsView = (name) =>
  path.join(__dirname, '..', 'views', 'ejs', `${name}.ejs`);

// Attach user context to all page routes without blocking unauthenticated visitors
pageRouter.use(optionalAuth);

/**
 * GET /
 * Home page — rendered with PUG.
 */
pageRouter.get('/', (req, res) => {
  res.render('pug/home', {
    title: 'Home',
    user: req.user,
    theme: req.cookies.userTheme || 'light',
  });
});

/**
 * GET /login
 * Login page — rendered with EJS.
 */
pageRouter.get('/login', (req, res) => {
  if (req.user) return res.redirect('/dashboard');
  res.render(ejsView('login'), {
    title: 'Login',
    theme: req.cookies.userTheme || 'light',
    error: null,
  });
});

/**
 * GET /register
 * Registration page — rendered with EJS.
 */
pageRouter.get('/register', (req, res) => {
  if (req.user) return res.redirect('/dashboard');
  res.render(ejsView('register'), {
    title: 'Register',
    theme: req.cookies.userTheme || 'light',
    error: null,
  });
});

/**
 * GET /dashboard
 * Protected dashboard page — rendered with PUG.
 * Redirects to /login if user is not authenticated.
 */
pageRouter.get('/dashboard', (req, res) => {
  if (!req.user) return res.redirect('/login');
  res.render('pug/dashboard', {
    title: 'Dashboard',
    user: req.user,
    theme: req.cookies.userTheme || 'light',
  });
});

/**
 * GET /themes
 * Theme selection page — rendered with EJS.
 */
pageRouter.get('/themes', (req, res) => {
  const themes = ['light', 'dark', 'ocean', 'forest', 'sunset'];
  res.render(ejsView('themes'), {
    title: 'Choose Your Theme',
    themes,
    currentTheme: req.cookies.userTheme || 'light',
    user: req.user,
  });
});
