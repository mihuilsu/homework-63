<div align="center">

# ⚡ Express Auth App

<p align="center">
  <strong>A production-ready Express.js server featuring JWT authentication, cookie-based theme preferences, and server-side rendering with both PUG and EJS.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-4.x-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/JWT-Auth-FB015B?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PUG-Templates-A86454?style=for-the-badge&logo=pug&logoColor=white" alt="PUG" />
  <img src="https://img.shields.io/badge/EJS-Templates-B4CA65?style=for-the-badge" alt="EJS" />
  <img src="https://img.shields.io/badge/bcryptjs-Hashing-red?style=for-the-badge" alt="bcryptjs" />
  <img src="https://img.shields.io/badge/cookie--parser-Cookies-F7DF1E?style=for-the-badge" alt="cookie-parser" />
</p>

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Server](#-running-the-server)
- [API Routes](#-api-routes)
- [Page Routes](#-page-routes)
- [Authentication Flow](#-authentication-flow)
- [Cookie & Theme System](#-cookie--theme-system)
- [Template Engines](#-template-engines)
- [Technologies](#-technologies)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 **JWT Authentication** | Register & login with signed JWTs stored in `httpOnly` cookies |
| 🍪 **Cookie-Based Themes** | Persist user theme preference across sessions via cookies |
| 🎨 **Dual Templating** | Server-side rendering with both **PUG** and **EJS** engines |
| 🛡️ **Protected Routes** | JWT-verifying middleware guards sensitive API endpoints |
| 📁 **Static Files** | Favicon and assets served from `/public` on every page |
| 🔑 **Password Hashing** | Passwords secured with `bcryptjs` (10 salt rounds) |
| 🌐 **5 Themes** | `light`, `dark`, `ocean`, `forest`, `sunset` — all CSS-variable driven |

---

## 🗂 Project Structure

```
express-auth-app/
├── config/
│   ├── index.js          # App-wide config (port, JWT, cookies)
│   └── userStore.js      # In-memory user store with bcrypt hashing
├── middleware/
│   └── auth.js           # JWT verification middleware
├── routes/
│   ├── auth.js           # /api/auth — register, login, logout, me
│   ├── theme.js          # /api/theme — get, set, reset theme cookie
│   ├── protected.js      # /api/protected — JWT-guarded endpoints
│   └── pages.js          # Page routes (PUG + EJS views)
├── views/
│   ├── pug/
│   │   ├── home.pug      # Home page
│   │   └── dashboard.pug # Authenticated dashboard
│   └── ejs/
│       ├── login.ejs     # Login form
│       ├── register.ejs  # Registration form
│       └── themes.ejs    # Theme selection page
├── public/
│   ├── favicon.ico       # Site favicon (served on all pages)
│   ├── styles/
│   │   └── main.css      # CSS variables + all styles
│   └── scripts/
│       ├── main.js       # Shared client JS (logout, theme init)
│       ├── auth.js       # Login / register form handlers
│       └── themes.js     # Theme card interaction
├── .env.example          # Environment variable template
├── package.json
└── server.js             # App entry point
```

---

## 🚀 Installation

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/your-username/homework-63.git
cd homework-63

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env
```

---

## ⚙️ Configuration

Edit `.env` to match your environment:

```env
PORT=3000
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | TCP port the server listens on |
| `JWT_SECRET` | — | **Required.** Secret key for signing JWTs. Use a long random string in production |
| `JWT_EXPIRES_IN` | `7d` | JWT lifetime (e.g. `1h`, `24h`, `7d`) |
| `NODE_ENV` | `development` | Set to `production` to enable secure cookies and hide error details |

> ⚠️ **Never commit your `.env` file.** It is listed in `.gitignore`.

---

## ▶️ Running the Server

```bash
# Production
npm start

# Development (auto-reload with nodemon)
npm run dev
```

The server starts at **http://localhost:3000** (or the `PORT` you configured).

---

## 🛣 API Routes

### 🔑 Authentication — `/api/auth`

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user. Sets `authToken` cookie on success |
| `POST` | `/api/auth/login` | ❌ | Authenticate an existing user. Sets `authToken` cookie |
| `POST` | `/api/auth/logout` | ❌ | Clear the `authToken` cookie |
| `GET` | `/api/auth/me` | ✅ (cookie) | Return the authenticated user's decoded JWT payload |

**POST `/api/auth/register`**

```json
// Request body
{ "username": "alice", "password": "secret123" }

// 201 Response
{
  "success": true,
  "message": "User registered successfully.",
  "user": { "id": "1712345678901", "username": "alice", "createdAt": "2024-04-05T..." }
}
```

**POST `/api/auth/login`**

```json
// Request body
{ "username": "alice", "password": "secret123" }

// 200 Response
{
  "success": true,
  "message": "Logged in successfully.",
  "user": { "id": "1712345678901", "username": "alice", "createdAt": "..." }
}
```

---

### 🎨 Theme — `/api/theme`

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/theme` | Return the current theme from cookie (defaults to `light`) |
| `POST` | `/api/theme` | Save the chosen theme to a cookie (1-year expiry) |
| `DELETE` | `/api/theme` | Clear the theme cookie (resets to default) |

**Valid themes:** `light`, `dark`, `ocean`, `forest`, `sunset`

**POST `/api/theme`**

```json
// Request body
{ "theme": "dark" }

// 200 Response
{ "success": true, "message": "Theme set to \"dark\".", "theme": "dark" }
```

---

### 🛡️ Protected — `/api/protected`

> All endpoints require a valid JWT in the `authToken` cookie (or `Authorization: Bearer <token>` header).

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/protected/dashboard` | Returns personalised stats for the authenticated user |
| `GET` | `/api/protected/profile` | Returns user profile with token metadata |

**GET `/api/protected/dashboard`** _(requires JWT)_

```json
// 200 Response
{
  "success": true,
  "message": "Welcome back, alice!",
  "data": {
    "userId": "1712345678901",
    "username": "alice",
    "serverTime": "2024-04-05T12:00:00.000Z",
    "stats": { "sessionsToday": 3, "lastLogin": "..." }
  }
}
```

**401 / 403 — Missing or invalid token:**

```json
{ "success": false, "message": "Access denied. No token provided." }
{ "success": false, "message": "Invalid or expired token." }
```

---

## 🌐 Page Routes

| Method | Path | Engine | Auth Required | Description |
|---|---|---|---|---|
| `GET` | `/` | PUG | ❌ | Home page with feature overview |
| `GET` | `/login` | EJS | ❌ | Login form (redirects to `/dashboard` if already logged in) |
| `GET` | `/register` | EJS | ❌ | Registration form (redirects to `/dashboard` if already logged in) |
| `GET` | `/dashboard` | PUG | ✅ | User dashboard (redirects to `/login` if not authenticated) |
| `GET` | `/themes` | EJS | ❌ | Interactive theme selection page |

---

## 🔄 Authentication Flow

```
┌─────────────┐   POST /api/auth/register   ┌──────────────────┐
│   Client    │ ────────────────────────────▶│  Express Server  │
│             │                              │                  │
│             │◀──────────────────────────── │  Hash password   │
│  Set-Cookie │   authToken (httpOnly JWT)   │  Sign JWT        │
│             │                              │  Set cookie      │
└─────────────┘                              └──────────────────┘

┌─────────────┐  GET /api/protected/...     ┌──────────────────┐
│   Client    │ ──── Cookie: authToken ────▶│  auth middleware  │
│             │                              │                  │
│             │◀────────────────────────────│  jwt.verify()    │
│   200 OK    │      Protected data          │  Attach req.user │
└─────────────┘                              └──────────────────┘
```

1. **Register / Login** → server creates a JWT, sets it as an `httpOnly` cookie
2. **Subsequent requests** → browser automatically sends the cookie
3. **`authenticateToken` middleware** verifies the JWT on protected routes
4. **Logout** → server clears the cookie

---

## 🍪 Cookie & Theme System

The theme preference is stored in a separate `userTheme` cookie:

```
Set-Cookie: userTheme=dark; Max-Age=31536000; SameSite=Lax; Path=/
```

- **`httpOnly: false`** — the client JS reads the cookie on page load to apply the theme instantly (no flash of unstyled content)
- **1-year `maxAge`** — the choice persists across browser sessions
- The theme is read by all server-side templates and applied as a CSS class on `<body>` (e.g. `class="theme-dark"`)

---

## 🎭 Template Engines

Both engines are registered and used side-by-side:

| Engine | Views directory | Used for |
|---|---|---|
| **PUG** | `views/pug/` | Home, Dashboard |
| **EJS** | `views/ejs/` | Login, Register, Themes |

All templates include:
- `<link rel="icon" href="/favicon.ico">` for favicon support
- The current theme class applied to `<body>`
- User context (`req.user`) when available

---

## 🛠 Technologies

<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/jsonwebtoken-FB015B?style=flat-square&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/bcryptjs-red?style=flat-square" />
  <img src="https://img.shields.io/badge/cookie--parser-F7DF1E?style=flat-square&logoColor=black" />
  <img src="https://img.shields.io/badge/PUG-A86454?style=flat-square&logo=pug&logoColor=white" />
  <img src="https://img.shields.io/badge/EJS-B4CA65?style=flat-square" />
  <img src="https://img.shields.io/badge/dotenv-ECD53F?style=flat-square&logo=dotenv&logoColor=black" />
</p>

---

## 📄 License

This project is licensed under the **MIT License**

---

<div align="center">
  <sub>Built with ❤️ using Express.js, JWT, and cookie-parser</sub>
</div>
