import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import { config } from './config/index.js';
import { authRouter } from './routes/auth.js';
import { themeRouter } from './routes/theme.js';
import { protectedRouter } from './routes/protected.js';
import { pageRouter } from './routes/pages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

/* ─── Template Engines ──────────────────────────────────────── */
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');                // Default engine: PUG

// Register EJS as a secondary engine so res.render('ejs/file')
// resolves to views/ejs/file.ejs automatically
app.engine('ejs', (await import('ejs')).renderFile);

/* ─── Middleware ─────────────────────────────────────────────── */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve favicon.ico and all other static assets from /public
app.use(express.static(path.join(__dirname, 'public')));

/* ─── Routes ─────────────────────────────────────────────────── */
app.use('/api/auth', authRouter);
app.use('/api/theme', themeRouter);
app.use('/api/protected', protectedRouter);
app.use('/', pageRouter);

/* ─── 404 Handler ────────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

/* ─── Global Error Handler ───────────────────────────────────── */
app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: config.nodeEnv === 'production' ? 'Internal server error.' : err.message,
  });
});

/* ─── Start Server ───────────────────────────────────────────── */
app.listen(config.port, () => {
  console.log(`🚀 Server running at http://localhost:${config.port}`);
  console.log(`   Environment : ${config.nodeEnv}`);
});

export default app;
