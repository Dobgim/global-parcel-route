import { Router } from "express";
import { readDB } from "../db.js";
import { verifyPassword, signToken } from "../auth.js";

const router = Router();

// POST /api/auth/login  { username, password }
router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }
  const db = readDB();
  const admin = db.admins.find((a) => a.username === username);
  if (!admin || !verifyPassword(password, admin.passwordHash)) {
    return res.status(401).json({ error: "Invalid username or password" });
  }
  const token = signToken({ id: admin.id, username: admin.username });
  res.json({ token, username: admin.username });
});

export default router;
