import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPublishedGuides } from "@/lib/guides";

export const revalidate = 3600;

const description =
  "Practical guides to Shopify theme development, Klaviyo email flows, Meta ads tracking and conversion rate optimisation.";

export const metadata: Metadata = {
  title: "Shopify guides",
  description,
  alternates: { canonical: "/guides" },
  openGraph: { title: "Shopify guides", description, url: "/guides", type: "website" },
};

export default async function GuidesPage() {
  const guides = await getPublishedGuides();
  // Nothing published yet: don't show an empty page to visitors or Google
  if (guides.length === 0) notFound();

  return (
    <div className="mx-auto max-w-3xl border-x border-ink/40">
      <header className="border-b border-ink/40 px-4 pb-8 pt-16 md:px-10 md:pt-24">
        <p className="label opacity-70">Notes from the work</p>
        <h1 className="display-title mt-3 pb-[0.2em] text-[clamp(3.5rem,10vw,6rem)]">guides.</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed opacity-80">{description}</p>
      </header>
      <ul>
        {guides.map((guide, i) => (
          <li key={guide.id} className="border-b border-ink/40">
            <Link
              href={`/guides/${guide.slug}`}
              className="group block px-4 py-8 transition-colors duration-300 hover:bg-ink hover:text-paper md:px-10"
            >
              <p className="label tabular-nums opacity-60">
                {String(i + 1).padStart(2, "0")} / {formatDate(guide.date)}
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl">
                {guide.title}
              </h2>
              <p className="mt-3 leading-relaxed opacity-80">{guide.description}</p>
              <p className="label mt-5">
                Read guide{" "}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
