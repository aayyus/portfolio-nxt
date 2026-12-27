import type { Metadata } from "next";
import dynamic from "next/dynamic";
// Below the fold: split into their own chunks so the first screen loads less script
const App = dynamic(() => import("./components/App"));
const Works = dynamic(() => import("./components/Works"));
const CursorGlow = dynamic(() => import("./components/CursorGlow"));
import Services from "./components/Services";
import { getPublishedGuides } from "@/lib/guides";
import Faq from "./components/Faq";
import { faqs } from "@/lib/faq";
import React from "react";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import About from "./components/About";
import Stack from "./components/Stack";
import Contact from "./components/Contact";
import SmoothScroll from "./components/SmoothScroll";
import Intro from "./components/Intro";
import MotionPrefs from "./components/MotionPrefs";
import { app, cartezy, ravers, services, site, socials } from "@/lib/site";
import { readJson } from "@/lib/storage";
import type { Project, Skill } from "@/lib/types";
import fallbackProjects from "@/data/projects.json";
import fallbackSkills from "@/data/skills.json";

// Served as a cached static page. Saving in the admin panel refreshes it
// immediately (the API routes call revalidatePath); this hourly refresh is
// only a safety net.
// Only the homepage is canonical at "/"; set here, not in the root layout,
// so 404 pages don't claim to be the homepage
export const metadata: Metadata = { alternates: { canonical: "/" } };

export const revalidate = 3600;

/** Live data, or the copy bundled with the build if the database is down —
 * a slightly stale portfolio beats an error page. */
async function loadContent(): Promise<{ projects: Project[]; skills: Skill[] }> {
  try {
    const [projects, skills] = await Promise.all([
      readJson<Project[]>("projects"),
      readJson<Skill[]>("skills"),
    ]);
    return { projects, skills };
  } catch (err) {
    console.error("Falling back to bundled data:", err);
    return {
      projects: fallbackProjects as Project[],
      skills: fallbackSkills as Skill[],
    };
  }
}

export default async function page() {
  const { projects, skills } = await loadContent();
  const hasGuides = (await getPublishedGuides()).length > 0;

  // Structured data so search engines understand who the site is about
  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    url: site.url,
    image: `${site.url}/aayush.jpg`,
    email: `mailto:${site.email}`,
    jobTitle: "Freelance Shopify Developer",
    knowsAbout: ["Shopify", "Shopify theme development", ...skills.map((s) => s.text)],
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressCountry: site.location.countryCode,
    },
    sameAs: socials.map((s) => s.href),
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: `${site.name} — Shopify Developer`,
        url: site.url,
        image: `${site.url}/aayush.jpg`,
        description: site.description,
        founder: { "@id": `${site.url}/#person` },
        areaServed: "Worldwide",
        address: person.address,
        serviceType: services.map((s) => s.title),
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#app`,
        name: app.name,
        url: app.url,
        description: app.intro,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Shopify",
        author: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${site.url}/#cartezy`,
        name: cartezy.name,
        url: cartezy.url,
        description: cartezy.intro,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Shopify",
        author: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "WebApplication",
        "@id": `${site.url}/#ravers`,
        name: ravers.name,
        url: ravers.url,
        description: ravers.intro,
        applicationCategory: "EntertainmentApplication",
        operatingSystem: "Web",
        author: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <MotionPrefs>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* First tab stop: lets keyboard users jump past the header */}
      <a
        href="#work"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to work
      </a>
      <SmoothScroll />
      <Intro />
      <CursorGlow />
      <SiteHeader />
      {/* overflow-x-clip (not hidden) keeps the sticky header working */}
      <main className="overflow-x-clip">
        <Hero skills={skills} />
        <About projectCount={projects.length} skillCount={skills.length} />
        <Services />
        <Works projects={projects} />
        <App />
        <Stack skills={skills} />
        <Faq />
        <Contact showGuides={hasGuides} />
      </main>
    </MotionPrefs>
  );
}
