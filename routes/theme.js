import { Router } from 'express';

export const themeRouter = Router();

const VALID_THEMES = ['light', 'dark', 'ocean', 'forest', 'sunset'];
const THEME_COOKIE = 'userTheme';
const COOKIE_OPTIONS = {
  httpOnly: false,          // Readable by client JS so the UI can apply it immediately
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
};

/**
 * GET /api/theme
 * Returns the user's saved theme preference (defaults to 'light').
 */
themeRouter.get('/', (req, res) => {
  const theme = req.cookies[THEME_COOKIE] || 'light';
  return res.json({ success: true, theme });
});

/**
 * POST /api/theme
 * Body: { theme: string }
 * Saves the user's chosen theme in a cookie.
 */
themeRouter.post('/', (req, res) => {
  const { theme } = req.body;

  if (!theme || !VALID_THEMES.includes(theme)) {
    return res.status(400).json({
      success: false,
      message: `Invalid theme. Valid options: ${VALID_THEMES.join(', ')}.`,
      validThemes: VALID_THEMES,
    });
  }

  res.cookie(THEME_COOKIE, theme, COOKIE_OPTIONS);

  return res.json({
    success: true,
    message: `Theme set to "${theme}".`,
    theme,
  });
});

/**
 * DELETE /api/theme
 * Resets the user's theme preference (clears the cookie).
 */
themeRouter.delete('/', (req, res) => {
  res.clearCookie(THEME_COOKIE);
  return res.json({ success: true, message: 'Theme preference reset to default.' });
});
