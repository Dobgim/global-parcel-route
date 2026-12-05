// Authentication helpers: password hashing (bcrypt) and JWT tokens.
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

function secret() {
  return process.env.JWT_SECRET || "dev-insecure-secret-change-me";
}

export function hashPassword(plain) {
  return bcrypt.hashSync(plain, 10);
}

export function verifyPassword(plain, hash) {
  try {
    return bcrypt.compareSync(plain, hash);
  } catch {
    return false;
  }
}

export function signToken(payload) {
  return jwt.sign(payload, secret(), { expiresIn: "8h" });
}

/** Express middleware — requires a valid Bearer token. */
export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Not authenticated" });
  try {
    req.admin = jwt.verify(token, secret());
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired session" });
  }
}
