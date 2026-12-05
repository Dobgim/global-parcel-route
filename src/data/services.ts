export interface Service {
  icon: "parcel" | "plane" | "truck" | "warehouse" | "globe" | "shield" | "ship" | "train" | "clipboard";
  title: string;
  description: string;
  image: string;
}

export const services: Service[] = [
  {
    icon: "plane",
    title: "Air Freight",
    description:
      "Fast, reliable international air cargo for time-sensitive shipments, with flexible scheduling and customs support.",
    image: "/images/air-freight.jpg",
  },
  {
    icon: "ship",
    title: "Sea Freight",
    description:
      "Cost-effective ocean shipping for large consignments — FCL and LCL options to ports around the world.",
    image: "/images/sea-freight.jpg",
  },
  {
    icon: "truck",
    title: "Road Freight",
    description:
      "Regional and cross-border road transport with dependable last-mile delivery to the final doorstep.",
    image: "/images/trucks-highway.jpg",
  },
  {
    icon: "train",
    title: "Rail Freight",
    description:
      "Efficient, sustainable rail transport for bulk and containerised cargo over long distances.",
    image: "/images/rail-freight.jpg",
  },
  {
    icon: "warehouse",
    title: "Warehousing & Fulfilment",
    description:
      "Secure storage, inventory management and pick-and-pack fulfilment to scale your distribution.",
    image: "/images/forklift.jpg",
  },
  {
    icon: "clipboard",
    title: "Supply Chain & Customs",
    description:
      "End-to-end supply chain support with documentation and customs clearance handled for you.",
    image: "/images/shipping-docs.jpg",
  },
];
