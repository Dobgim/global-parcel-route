export interface Service {
  icon: "parcel" | "plane" | "truck" | "warehouse" | "globe" | "shield";
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: "parcel",
    title: "Express Courier",
    description:
      "Door-to-door parcel delivery with priority handling and fast transit times for time-sensitive shipments.",
  },
  {
    icon: "plane",
    title: "Air Freight",
    description:
      "Reliable international air cargo for larger consignments, with customs support and flexible scheduling.",
  },
  {
    icon: "truck",
    title: "Road & Last-Mile",
    description:
      "Regional road freight and dependable last-mile delivery that gets packages to the final doorstep on time.",
  },
  {
    icon: "warehouse",
    title: "Warehousing & Fulfilment",
    description:
      "Secure storage, inventory management and pick-and-pack fulfilment to scale your distribution.",
  },
  {
    icon: "globe",
    title: "International Logistics",
    description:
      "End-to-end cross-border shipping with documentation handled and clear, transparent pricing.",
  },
  {
    icon: "shield",
    title: "Insured Shipping",
    description:
      "Optional coverage and careful handling so high-value and fragile goods arrive protected and intact.",
  },
];
