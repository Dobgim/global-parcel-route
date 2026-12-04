// ---------------------------------------------------------------------------
// DEMO tracking data only — for previewing how the tracking page looks.
// This is NOT a real tracking system. Before you go live you must connect the
// tracking form to your real operations / carrier data (an API or database),
// and the page clearly labels results as "Sample data" until you do.
// ---------------------------------------------------------------------------

export interface TrackingEvent {
  date: string;
  location: string;
  status: string;
  done: boolean;
}

export interface Shipment {
  id: string;
  service: string;
  origin: string;
  destination: string;
  estimated: string;
  events: TrackingEvent[];
}

export const demoShipments: Record<string, Shipment> = {
  "GPR-DEMO-1001": {
    id: "GPR-DEMO-1001",
    service: "Express Courier",
    origin: "London, United Kingdom",
    destination: "Toronto, Canada",
    estimated: "In transit — sample timeline",
    events: [
      { date: "Day 1, 09:12", location: "London, UK", status: "Picked up", done: true },
      { date: "Day 1, 18:40", location: "London Hub", status: "Processed at facility", done: true },
      { date: "Day 2, 06:05", location: "In transit", status: "Departed origin country", done: true },
      { date: "Day 3", location: "Toronto, CA", status: "Arriving at destination", done: false },
    ],
  },
  "GPR-DEMO-2002": {
    id: "GPR-DEMO-2002",
    service: "Air Freight",
    origin: "Dubai, UAE",
    destination: "Nairobi, Kenya",
    estimated: "Out for delivery — sample timeline",
    events: [
      { date: "Day 1", location: "Dubai, UAE", status: "Booked & collected", done: true },
      { date: "Day 2", location: "Dubai Airport", status: "Customs cleared", done: true },
      { date: "Day 3", location: "Nairobi, KE", status: "Arrived at local facility", done: true },
      { date: "Day 3", location: "Nairobi, KE", status: "Out for delivery", done: true },
    ],
  },
};
