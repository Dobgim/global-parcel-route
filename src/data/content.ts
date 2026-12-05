// ---------------------------------------------------------------------------
// Sample testimonials, industries and FAQs. Replace with your real content.
// ---------------------------------------------------------------------------

export const industries = [
  { name: "E-commerce", icon: "cart" },
  { name: "Retail", icon: "store" },
  { name: "Manufacturing", icon: "factory" },
  { name: "Healthcare", icon: "health" },
  { name: "Automotive", icon: "car" },
  { name: "Food & Beverage", icon: "food" },
] as const;

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Our parcels always arrive on time and the tracking keeps our customers informed. A reliable partner for our online store.",
    name: "Sample Customer",
    role: "Online Retailer",
    initials: "SC",
  },
  {
    quote:
      "Shipping internationally used to be stressful. Now the documentation is handled and we always know where our freight is.",
    name: "Sample Customer",
    role: "Export Manager",
    initials: "SC",
  },
  {
    quote:
      "Fast pickups, careful handling and friendly support. Exactly what we needed to scale our distribution.",
    name: "Sample Customer",
    role: "Operations Lead",
    initials: "SC",
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: "How do I track my shipment?",
    a: "Enter your tracking number on the Track page to see the latest status of your parcel. Your tracking number is provided when your shipment is booked.",
  },
  {
    q: "Which countries do you deliver to?",
    a: "We ship to major destinations across every region. Contact us with your origin and destination and we'll confirm the best route and timeline.",
  },
  {
    q: "How are shipping costs calculated?",
    a: "Pricing depends on the weight, dimensions, destination and service you choose. Request a quote and we'll give you a clear, upfront price with no hidden fees.",
  },
  {
    q: "Can I insure my shipment?",
    a: "Yes. We offer optional coverage for high-value and fragile goods so your items are protected throughout their journey.",
  },
  {
    q: "How do I request a pickup?",
    a: "Head to the Contact page, tell us what you need to ship, and our team will arrange a pickup that suits your schedule.",
  },
];
