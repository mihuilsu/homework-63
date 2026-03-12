import bcrypt from 'bcryptjs';

/**
 * In-memory user store.
 * Replace with a real database (MongoDB, PostgreSQL, etc.) in production.
 */
const users = new Map();

const SALT_ROUNDS = 10;

export const userStore = {
  /** Create a new user with a hashed password */
  async create(username, password) {
    if (users.has(username)) {
      return { error: 'Username already exists.' };
    }
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = {
      id: Date.now().toString(),
      username,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };
    users.set(username, user);
    return { user: sanitize(user) };
  },

  /** Verify username and password, returning the sanitized user on success */
  async verify(username, password) {
    const user = users.get(username);
    if (!user) return { error: 'Invalid credentials.' };

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return { error: 'Invalid credentials.' };

    return { user: sanitize(user) };
  },

  /** Find a user by username (returns sanitized object) */
  findByUsername(username) {
    const user = users.get(username);
    return user ? sanitize(user) : null;
  },
};

/** Strip sensitive fields before returning user data */
function sanitize({ id, username, createdAt }) {
  return { id, username, createdAt };
}
