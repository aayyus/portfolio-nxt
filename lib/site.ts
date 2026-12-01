import type { ImageAlign } from "./types";

/** Site-wide copy and links, kept in one place so they're easy to edit. */
export const site = {
  name: "Aayush Sharma",
  /** Canonical address, used for link previews, the sitemap and robots.txt. */
  url: "https://aayushsharma.work",
  /** Search-result title: leads with the phrase people actually search for. */
  title: "Aayush Sharma — Freelance Shopify Developer & Shopify Expert",
  description:
    "Freelance Shopify developer based in Kathmandu, Nepal, working with brands worldwide. Custom Shopify theme development, store builds, Klaviyo email automation, Meta ads tracking and conversion rate optimisation.",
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

/** The "What I do" section, and the services listed for search engines. */
export const services = [
  {
    title: "Shopify development",
    text: "Custom themes and theme customisation in Liquid, JavaScript and CSS: new sections your team can edit, store builds, migrations and speed work.",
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
    text: "Product page, cart and checkout improvements based on how shoppers actually behave, so more of the traffic you already have ends in an order.",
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
