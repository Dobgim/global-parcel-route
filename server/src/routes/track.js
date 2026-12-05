import { Router } from "express";
import { readDB } from "../db.js";

const router = Router();

// GET /api/track/:number  — public shipment lookup by tracking number.
router.get("/:number", (req, res) => {
  const number = String(req.params.number || "").trim().toUpperCase();
  if (!number) return res.status(400).json({ error: "Tracking number required" });

  const db = readDB();
  const s = db.shipments.find((x) => x.trackingNumber.toUpperCase() === number);
  if (!s) {
    return res.status(404).json({ error: "No shipment found with that tracking number." });
  }

  // Public-safe view (no internal sender/receiver contact details).
  res.json({
    trackingNumber: s.trackingNumber,
    status: s.status,
    service: s.service,
    origin: s.origin,
    destination: s.destination,
    estimatedDelivery: s.estimatedDelivery,
    receiverName: s.receiverName,
    updatedAt: s.updatedAt,
    events: (s.events || [])
      .slice()
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
  });
});

export default router;
