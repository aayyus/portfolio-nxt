import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/GuideChrome";
import { getPublishedGuides } from "@/lib/guides";
import { site } from "@/lib/site";

export const revalidate = 3600;

type Props = { params: { slug: string } };

async function findGuide(slug: string) {
  return (await getPublishedGuides()).find((g) => g.slug === slug);
}

export async function generateStaticParams() {
  return (await getPublishedGuides()).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await findGuide(params.slug);
  if (!guide) return {};
  const url = `/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      type: "article",
      publishedTime: guide.date,
      modifiedTime: guide.updated ?? guide.date,
      authors: [site.name],
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params.slug);
  if (!guide) notFound();

  // Tells search engines this is an article, who wrote it and when
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    dateModified: guide.updated ?? guide.date,
    mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
    author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
    publisher: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <GuideArticle guide={guide} />
    </>
  );
}
