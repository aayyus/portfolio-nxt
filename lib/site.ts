import type { ImageAlign } from "./types";

/** Site-wide copy and links, kept in one place so they're easy to edit. */
export const site = {
  name: "Aayush Sharma",
  /** Canonical address, used for link previews, the sitemap and robots.txt. */
  url: "https://aayushsharma.work",
  /** Search-result title: leads with the phrase people actually search for. */
  title: "Aayush Sharma — Freelance Shopify Developer & Shopify App Developer",
  description:
    "Freelance Shopify developer based in Kathmandu, Nepal, working with brands worldwide, and maker of two Shopify apps: Croezy for A/B testing and Cartezy for bundles and upsells. Theme development, store builds, Klaviyo email automation, Meta ads tracking and conversion rate optimisation.",
  location: { city: "Kathmandu", country: "Nepal", countryCode: "NP" },
  wordmark: "aayush",
  email: "aayushat902@gmail.com",
  roles: [
    "Shopify Developer",
    "Klaviyo Automation",
    "Meta Advertising",
    "Conversion Rate Optimisation",
  ],
  /** City highlighted in the header's world-clock ticker. */
  homeCity: "Kathmandu",
};

/**
 * Croezy, my own Shopify app. Every fact and figure here is taken from
 * croezy.store; update both together.
 */
export const app = {
  name: "Croezy",
  domain: "croezy.store",
  url: "https://www.croezy.store/",
  category: "A/B testing app for Shopify",
  intro:
    "I designed and built Croezy, an A/B testing app for Shopify stores. It shows half a store's shoppers the control and half a variant, then says which one earned more per visitor.",
  detail:
    "Merchants can test prices, pages, offers, themes and checkout messages without code. A planner estimates how long each test needs, and a losing variant is paused before it costs sales.",
  facts: [
    "Eight kinds of test, from a headline to a price",
    "Free up to 100 orders a month, paid plans from $19",
    "In early access now",
  ],
  demo: {
    title: "Free shipping threshold",
    kind: "Offer test",
    control: { letter: "A", label: "$5.99 shipping", value: 2.41 },
    variant: { letter: "B", label: "free over $50", value: 2.78 },
    /** The app's list of tests; the first is the one shown open */
    tests: [
      { name: "Free shipping threshold", kind: "Offer", status: "Winner" },
      { name: "Product page headline", kind: "Content", status: "Too early" },
      { name: "Linen tee, $24 or $27", kind: "Price", status: "Too early" },
      { name: "New theme against current", kind: "Theme", status: "Running" },
      { name: "Two for $40", kind: "Offer", status: "Paused" },
      { name: "Delivery note at checkout", kind: "Checkout", status: "Running" },
    ],
    funnel: [
      { step: "Product page", a: "100%", b: "100%" },
      { step: "Added to cart", a: "9.8%", b: "11.2%" },
      { step: "Checkout", a: "4.1%", b: "4.9%" },
      { step: "Ordered", a: "2.6%", b: "3.0%" },
    ],
    readiness: [
      { label: "Orders per group", value: "312 of 300" },
      { label: "Days running", value: "9 of 7" },
    ],
    alt: "Croezy's result screen for a demo test of a free shipping threshold: variant B earned $2.78 per visitor against $2.41 for control A.",
  },
};

/**
 * Cartezy, my second Shopify app. Every fact and figure here is taken from
 * cartezy.store; update both together.
 */
export const cartezy = {
  name: "Cartezy",
  domain: "cartezy.store",
  url: "https://cartezy.store/",
  installUrl: "https://app.cartezy.store/",
  category: "Bundles and upsells for Shopify",
  intro:
    "I designed and built Cartezy, a bundles and upsells app for Shopify. Quantity breaks, bundles, free gifts, cart goals and upsells that add the exact variant, stack with promo codes and show up on every packing slip.",
  detail:
    "Every item in a bundle goes into the cart in one request, or none of it does. Discounts are worked out live at checkout by a Shopify Function, and bundled items carry a visible Bundle line so the warehouse packs the right things.",
  facts: [
    "One flat price that never rises with your sales",
    "Free plan, then $9.99 or $39.99 a month",
    "Theme app blocks for Horizon, Dawn and other 2.0 themes",
  ],
  demo: {
    product: "Everyday organic tee",
    variant: "Washed black · M · $24.00",
    tiers: [
      { label: "1 tee", note: "Standard price", total: "$24.00", was: "" },
      { label: "2 tees", note: "Save 10% · $21.60 each", total: "$43.20", was: "$48.00", popular: true },
      { label: "3 tees", note: "Save 15% · $20.40 each", total: "$61.20", was: "$72.00" },
    ],
    goal: { text: "Add $26.00 for free shipping", progress: 24 / 50 },
    cart: [
      { name: "Everyday tee × 1", note: "Bundle: Tee 3-pack", price: "$24.00" },
      { name: "Canvas tote", note: "Free gift", price: "Free" },
    ],
    alt: "Cartezy's bundle picker on a product page: one tee at $24, two for $43.20 saving 10%, three for $61.20 saving 15%, beside a cart with a free shipping goal and a free gift.",
  },
};

/** The "What I do" section, and the services listed for search engines. */
export const services = [
  {
    title: "Shopify development",
    text: "Custom themes and theme customisation in Liquid, JavaScript and CSS: new sections your team can edit, store builds, migrations, speed work and custom Shopify apps.",
  },
  {
    title: "Klaviyo email automation",
    text: "Welcome, abandoned cart, browse abandonment and post-purchase flows, with the segmentation and templates to keep customers coming back.",
  },
  {
    title: "Meta ads tracking",
    text: "Meta pixel and Conversions API set up properly, so purchases are measured accurately and your campaigns have reliable data to learn from.",
  },
  {
    title: "Conversion rate optimisation",
    text: "Product page, cart and checkout improvements based on how shoppers behave, tested where the traffic allows, so more of the traffic you already have ends in an order.",
  },
];

export const socials = [
  {
    label: "LinkedIn",
    handle: "in/aayush-sharma",
    href: "https://www.linkedin.com/in/aayush-sharma-3a167222b/",
  },
  { label: "GitHub", handle: "@aayyus", href: "https://github.com/aayyus/" },
  { label: "Instagram", handle: "@aayyus._", href: "https://www.instagram.com/aayyus._/" },
];

export const navLinks = [
  { label: "work", href: "#work" },
  { label: "about", href: "#about" },
  { label: "services", href: "#services" },
  { label: "apps", href: "#app" },
  { label: "stack", href: "#stack" },
  { label: "contact", href: "#contact" },
];

// One city per major time zone, west to east, so the ticker runs around
// the whole globe.
export const clocks = [
  { city: "Honolulu", tz: "Pacific/Honolulu" },
  { city: "Anchorage", tz: "America/Anchorage" },
  { city: "Los Angeles", tz: "America/Los_Angeles" },
  { city: "Denver", tz: "America/Denver" },
  { city: "Chicago", tz: "America/Chicago" },
  { city: "New York", tz: "America/New_York" },
  { city: "São Paulo", tz: "America/Sao_Paulo" },
  { city: "Reykjavik", tz: "Atlantic/Reykjavik" },
  { city: "London", tz: "Europe/London" },
  { city: "Paris", tz: "Europe/Paris" },
  { city: "Cairo", tz: "Africa/Cairo" },
  { city: "Moscow", tz: "Europe/Moscow" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "Karachi", tz: "Asia/Karachi" },
  { city: "Delhi", tz: "Asia/Kolkata" },
  { city: "Kathmandu", tz: "Asia/Kathmandu" },
  { city: "Dhaka", tz: "Asia/Dhaka" },
  { city: "Bangkok", tz: "Asia/Bangkok" },
  { city: "Singapore", tz: "Asia/Singapore" },
  { city: "Tokyo", tz: "Asia/Tokyo" },
  { city: "Adelaide", tz: "Australia/Adelaide" },
  { city: "Sydney", tz: "Australia/Sydney" },
  { city: "Auckland", tz: "Pacific/Auckland" },
];

// Written out in full (not built as `object-${align}`) so Tailwind's
// content scanner keeps these classes in the production build.
export const objectPosition: Record<ImageAlign, string> = {
  top: "object-top",
  center: "object-center",
  bottom: "object-bottom",
  left: "object-left",
  right: "object-right",
};
