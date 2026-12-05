import { Router } from "express";
import { readDB, writeDB } from "../db.js";
import { requireAuth } from "../auth.js";

const router = Router();
router.use(requireAuth); // every route below requires a logged-in admin

function generateTrackingNumber(db) {
  let candidate;
  do {
    candidate = `GPR${Math.floor(100000 + Math.random() * 900000)}`;
  } while (db.shipments.some((s) => s.trackingNumber === candidate));
  return candidate;
}

const EDITABLE_FIELDS = [
  "service",
  "status",
  "senderName",
  "receiverName",
  "receiverEmail",
  "origin",
  "destination",
  "weight",
  "estimatedDelivery",
  "note",
];

// GET /api/shipments — list all (newest first)
router.get("/", (_req, res) => {
  const db = readDB();
  const list = db.shipments
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(list);
});

// GET /api/shipments/:id
router.get("/:id", (req, res) => {
  const db = readDB();
  const s = db.shipments.find((x) => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: "Shipment not found" });
  res.json(s);
});

// POST /api/shipments — create
router.post("/", (req, res) => {
  const db = readDB();
  const b = req.body || {};
  let tracking = String(b.trackingNumber || "").trim().toUpperCase();
  if (tracking && db.shipments.some((s) => s.trackingNumber.toUpperCase() === tracking)) {
    return res.status(409).json({ error: "That tracking number already exists" });
  }
  if (!tracking) tracking = generateTrackingNumber(db);

  const now = new Date().toISOString();
  const shipment = {
    id: crypto.randomUUID(),
    trackingNumber: tracking,
    service: b.service || "Express Courier",
    status: b.status || "Pending",
    senderName: b.senderName || "",
    receiverName: b.receiverName || "",
    receiverEmail: b.receiverEmail || "",
    origin: b.origin || "",
    destination: b.destination || "",
    weight: b.weight || "",
    estimatedDelivery: b.estimatedDelivery || "",
    note: b.note || "",
    events: [
      {
        id: crypto.randomUUID(),
        status: b.status || "Pending",
        location: b.origin || "",
        note: "Shipment record created",
        timestamp: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };
  db.shipments.push(shipment);
  writeDB(db);
  res.status(201).json(shipment);
});

// PUT /api/shipments/:id — update fields
router.put("/:id", (req, res) => {
  const db = readDB();
  const s = db.shipments.find((x) => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: "Shipment not found" });
  const b = req.body || {};
  for (const field of EDITABLE_FIELDS) {
    if (field in b) s[field] = b[field];
  }
  s.updatedAt = new Date().toISOString();
  writeDB(db);
  res.json(s);
});

// DELETE /api/shipments/:id
router.delete("/:id", (req, res) => {
  const db = readDB();
  const idx = db.shipments.findIndex((x) => x.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Shipment not found" });
  db.shipments.splice(idx, 1);
  writeDB(db);
  res.json({ ok: true });
});

// POST /api/shipments/:id/events — add a tracking update (also sets current status)
router.post("/:id/events", (req, res) => {
  const db = readDB();
  const s = db.shipments.find((x) => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: "Shipment not found" });
  const b = req.body || {};
  if (!b.status) return res.status(400).json({ error: "Event status is required" });

  const event = {
    id: crypto.randomUUID(),
    status: b.status,
    location: b.location || "",
    note: b.note || "",
    timestamp: b.timestamp ? new Date(b.timestamp).toISOString() : new Date().toISOString(),
  };
  s.events = s.events || [];
  s.events.push(event);
  s.status = b.status;
  s.updatedAt = new Date().toISOString();
  writeDB(db);
  res.status(201).json(s);
});

// DELETE /api/shipments/:id/events/:eventId
router.delete("/:id/events/:eventId", (req, res) => {
  const db = readDB();
  const s = db.shipments.find((x) => x.id === req.params.id);
  if (!s) return res.status(404).json({ error: "Shipment not found" });
  s.events = (s.events || []).filter((e) => e.id !== req.params.eventId);
  s.updatedAt = new Date().toISOString();
  writeDB(db);
  res.json(s);
});

export default router;
