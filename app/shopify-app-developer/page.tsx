import type { Metadata } from "next";
import Link from "next/link";
import { GuideShell } from "@/components/GuideChrome";
import { app, cartezy, site } from "@/lib/site";

const title = "Shopify App Developer — custom and public Shopify apps";
const description =
  "Aayush Sharma is a freelance Shopify app developer and the maker of Croezy (A/B testing) and Cartezy (bundles and upsells). Custom apps, theme app extensions and integrations for Shopify stores.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/shopify-app-developer" },
  openGraph: { title, description, url: "/shopify-app-developer", type: "website" },
};

// What can be built. Kept to work that is actually offered.
const builds = [
  {
    title: "Custom apps for one store",
    text: "A private app that does the one job your store needs: syncing data with another system, automating an admin task, or adding a feature no app in the App Store covers.",
  },
  {
    title: "Theme app extensions",
    text: "App blocks and embeds merchants add in the theme editor, so features install cleanly and come out cleanly when the app is removed.",
  },
  {
    title: "Testing and analytics features",
    text: "Experiments, tracking and reporting built on Shopify's data, from the work on Croezy: splitting traffic, counting orders per group and reading the result.",
  },
  {
    title: "Bundles, upsells and checkout discounts",
    text: "Quantity breaks, bundles and gifts priced by Shopify Functions at checkout, from the work on Cartezy: discounts that stack with promo codes and orders your warehouse can pack.",
  },
  {
    title: "Integrations",
    text: "Connecting Shopify with Klaviyo, Meta and other tools through their APIs and webhooks, with the data checked end to end.",
  },
];

export default function AppDeveloperPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Shopify app development",
    serviceType: "Shopify app development",
    description,
    url: `${site.url}/shopify-app-developer`,
    areaServed: "Worldwide",
    provider: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
  };

  return (
    <GuideShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-4xl border-x border-ink/40">
        <header className="border-b border-ink/40 px-4 pb-12 pt-16 md:px-10 md:pt-24">
          <p className="label opacity-80">Shopify app development</p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.04em] md:text-6xl">
            Shopify app developer, and maker of {app.name} and {cartezy.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-80 md:text-xl">
            I&apos;m {site.name}, a freelance Shopify developer in {site.location.city},{" "}
            {site.location.country}. Besides themes and store builds, I build Shopify apps. Two of
            my own are live: {app.name} for A/B testing and {cartezy.name} for bundles and upsells.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Shopify app project")}`}
              className="label inline-flex h-11 items-center bg-ink px-5 text-paper transition-opacity hover:opacity-85"
            >
              Email me about an app
            </a>
            {[app, cartezy].map((a) => (
              <a
                key={a.domain}
                href={a.url}
                target="_blank"
                rel="noreferrer"
                className="label inline-flex h-11 items-center border border-ink px-5 transition-colors hover:bg-ink hover:text-paper"
              >
                See {a.domain} ↗
              </a>
            ))}
          </div>
        </header>

        {[
          { a: app, heading: `${app.name}: an A/B testing app for Shopify` },
          { a: cartezy, heading: `${cartezy.name}: bundles and upsells for Shopify` },
        ].map(({ a, heading }) => (
          <section key={a.domain} className="border-b border-ink/40 px-4 py-12 md:px-10 md:py-16">
            <p className="label opacity-80">Case study</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{heading}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed">
              <p>{a.intro}</p>
              <p className="opacity-80">{a.detail}</p>
            </div>
            <ul className="mt-8 border-t border-ink/40">
              {a.facts.map((fact) => (
                <li key={fact} className="border-b border-ink/40 py-3">
                  {fact}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="border-b border-ink/40">
          <h2 className="px-4 pt-12 text-3xl font-semibold tracking-[-0.03em] md:px-10 md:pt-16 md:text-4xl">
            Shopify apps I can build for you
          </h2>
          <ul className="mt-8 grid border-t border-ink/40 md:grid-cols-2">
            {builds.map((b, i) => (
              <li
                key={b.title}
                className={`border-b border-ink/40 p-4 md:p-8 ${i % 2 === 0 ? "md:border-r" : ""} ${i >= builds.length - 2 ? "md:border-b-0" : ""} last:border-b-0`}
              >
                <h3 className="text-xl font-semibold tracking-[-0.02em] md:text-2xl">{b.title}</h3>
                <p className="mt-3 leading-relaxed opacity-80">{b.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-ink px-4 py-12 text-paper md:px-10 md:py-16">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Have an app in mind?</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed opacity-85">
            Send a short description of what it should do and which store it&apos;s for. I&apos;ll
            reply with questions, a proposed scope and a timeline.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Shopify app project")}`}
              className="label inline-flex h-11 items-center border border-paper px-5 transition-colors hover:bg-paper hover:text-ink"
            >
              {site.email}
            </a>
            <Link
              href="/#work"
              className="label inline-flex h-11 items-center border border-paper/40 px-5 transition-colors hover:border-paper"
            >
              See my store work
            </Link>
          </div>
        </section>
      </div>
    </GuideShell>
  );
}
