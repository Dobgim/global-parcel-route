import "./env.js";
import express from "express";
import cors from "cors";
import { readDB, writeDB } from "./db.js";
import { hashPassword } from "./auth.js";
import authRoutes from "./routes/auth.js";
import trackRoutes from "./routes/track.js";
import shipmentRoutes from "./routes/shipments.js";

const app = express();

const origins = (process.env.CLIENT_ORIGIN || "").trim();
app.use(cors({ origin: origins ? origins.split(",").map((o) => o.trim()) : true }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/track", trackRoutes);
app.use("/api/shipments", shipmentRoutes);

// Create a default admin on first run if none exists, and print the credentials.
(function ensureAdmin() {
  const db = readDB();
  if (db.admins.length === 0) {
    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "gpr-admin-2026!";
    db.admins.push({
      id: crypto.randomUUID(),
      username,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    });
    writeDB(db);
    console.log("\n──────────────────────────────────────────────");
    console.log("  Default admin account created:");
    console.log(`    Username: ${username}`);
    console.log(`    Password: ${password}`);
    console.log("  Change these in server/.env (then delete data/db.json");
    console.log("  or run `npm run seed`) before going live.");
    console.log("──────────────────────────────────────────────\n");
  }
})();

const PORT = process.env.PORT || 4360;
app.listen(PORT, () => {
  console.log(`Global Parcel Route API running on http://localhost:${PORT}`);
});
