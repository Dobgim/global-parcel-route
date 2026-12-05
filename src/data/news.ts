// ---------------------------------------------------------------------------
// Sample news/blog articles. Replace these with your real company updates.
// `image` points to a file in /public/images.
// ---------------------------------------------------------------------------

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  category: string;
  date: string; // ISO date
  author: string;
}

export const articles: Article[] = [
  {
    slug: "expanding-our-global-network",
    title: "Expanding our global delivery network",
    excerpt:
      "We're opening new routes to connect more businesses and customers across continents, with faster transit and clearer tracking.",
    body: [
      "At Global Parcel Route, our mission is to make shipping simple, reliable and transparent — wherever your parcel needs to go.",
      "This update outlines how we're growing our network of partners and routes to reach more destinations, while keeping transit times short and pricing clear.",
      "Replace this sample article with your own company news before going live.",
    ],
    image: "/images/containers-yard.jpg",
    category: "Company",
    date: "2026-11-20",
    author: "Global Parcel Route Team",
  },
  {
    slug: "tips-for-packing-parcels-safely",
    title: "5 tips for packing your parcels safely",
    excerpt:
      "A well-packed parcel arrives in better shape. Here are five simple steps to protect your items in transit.",
    body: [
      "Good packaging is the first step to a smooth delivery. These tips help your items arrive safely and on time.",
      "Use the right box size, cushion fragile items, seal all seams with strong tape, label clearly, and keep your receipt and tracking number.",
      "Replace this sample article with your own guidance before going live.",
    ],
    image: "/images/packing-box.jpg",
    category: "Guides",
    date: "2026-11-12",
    author: "Global Parcel Route Team",
  },
  {
    slug: "last-mile-delivery-done-right",
    title: "Last-mile delivery, done right",
    excerpt:
      "The final step of a journey matters most. Here's how we focus on getting parcels to the doorstep reliably.",
    body: [
      "The last mile is where customer experience is won or lost. We invest in dependable local delivery so your parcels arrive as promised.",
      "From route planning to delivery confirmation, every step is built around reliability and clear communication.",
      "Replace this sample article with your own content before going live.",
    ],
    image: "/images/scooter-courier.jpg",
    category: "Operations",
    date: "2026-10-30",
    author: "Global Parcel Route Team",
  },
  {
    slug: "shipping-for-online-stores",
    title: "Shipping solutions for online stores",
    excerpt:
      "Growing an online business? Learn how our fulfilment and shipping options help you scale with confidence.",
    body: [
      "E-commerce businesses need shipping that keeps up with demand. Our warehousing and fulfilment services are built to scale with you.",
      "Store your inventory, let us pick, pack and ship, and give your customers reliable delivery and tracking.",
      "Replace this sample article with your own content before going live.",
    ],
    image: "/images/ecommerce-shopping.jpg",
    category: "Business",
    date: "2026-10-15",
    author: "Global Parcel Route Team",
  },
];
