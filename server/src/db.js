// Simple, dependency-free JSON-file database.
// Stores everything in server/data/db.json. Good for a single-service
// shipment tracker; swap for Postgres/MySQL later by replacing this module.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(here, "..", "data");
const DB_FILE = join(DATA_DIR, "db.json");

const EMPTY = { admins: [], shipments: [] };

function ensure() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
  if (!existsSync(DB_FILE)) writeFileSync(DB_FILE, JSON.stringify(EMPTY, null, 2));
}

export function readDB() {
  ensure();
  try {
    const parsed = JSON.parse(readFileSync(DB_FILE, "utf8"));
    return { admins: [], shipments: [], ...parsed };
  } catch {
    return structuredClone(EMPTY);
  }
}

export function writeDB(data) {
  ensure();
  writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}
