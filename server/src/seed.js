import "./env.js";
import { readDB, writeDB } from "./db.js";
import { hashPassword } from "./auth.js";

// Creates or resets the admin account from ADMIN_USERNAME / ADMIN_PASSWORD.
const username = process.env.ADMIN_USERNAME || "admin";
const password = process.env.ADMIN_PASSWORD || "gpr-admin-2026!";

const db = readDB();
const existing = db.admins.find((a) => a.username === username);
if (existing) {
  existing.passwordHash = hashPassword(password);
  console.log(`Updated password for admin "${username}".`);
} else {
  db.admins.push({
    id: crypto.randomUUID(),
    username,
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  });
  console.log(`Created admin "${username}".`);
}
writeDB(db);

console.log("\n=== Admin credentials ===");
console.log(`Username: ${username}`);
console.log(`Password: ${password}`);
console.log("Change these in server/.env, then re-run `npm run seed`.\n");
