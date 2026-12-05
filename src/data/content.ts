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
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "What we value most is the consistency and transparency Global Parcel Route brings to our logistics. Their approach fits perfectly with our fast-moving e-commerce operations.",
    name: "Laura Julian",
    role: "Operations Lead, Online Retail",
    image: "/images/person-1.jpg",
  },
  {
    quote:
      "Shipping internationally used to be stressful. Now the documentation is handled and we always know the status of our freight at every checkpoint.",
    name: "Daniel Fischer",
    role: "Export Manager",
    image: "/images/person-2.jpg",
  },
  {
    quote:
      "Fast pickups, careful handling and friendly support. Exactly what we needed to scale our distribution with confidence.",
    name: "Thomas Reed",
    role: "Supply Chain Manager",
    image: "/images/person-3.jpg",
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
