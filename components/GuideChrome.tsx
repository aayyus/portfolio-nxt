import React from "react";
import Link from "next/link";
import Markdown from "react-markdown";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/guides";
import type { Guide } from "@/lib/types";

/** Header and footer for the guides pages: quieter than the homepage's. */
export function GuideShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-ink/40 bg-paper px-4 md:px-6">
        <Link href="/" className="text-2xl font-bold tracking-[-0.06em]">
          {site.wordmark}.
        </Link>
        <nav className="label flex items-center gap-5 md:gap-8">
          <Link href="/#work" className="hidden opacity-70 hover:opacity-100 sm:inline">
            Work
          </Link>
          <Link href="/guides" className="opacity-70 hover:opacity-100">
            Guides
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex h-9 items-center border border-ink px-4 transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            Contact
          </a>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="label flex flex-wrap items-center justify-between gap-3 border-t border-ink/40 px-4 py-4 opacity-80 md:px-6">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <Link href="/">Back to the portfolio ↗</Link>
      </footer>
    </div>
  );
}

/** One guide, rendered from its Markdown, ending with a prompt to get in touch. */
export function GuideArticle({ guide }: { guide: Guide }) {
  return (
    <article className="mx-auto max-w-3xl border-x border-ink/40">
      <header className="border-b border-ink/40 px-4 pb-10 pt-16 md:px-10 md:pt-24">
        <p className="label opacity-70">
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>{" "}
          / {formatDate(guide.date)}
        </p>
        <h1 className="mt-5 text-4xl font-bold leading-[1.02] tracking-[-0.04em] md:text-6xl">
          {guide.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed opacity-80 md:text-xl">{guide.description}</p>
        <p className="label mt-8 opacity-70">
          By {site.name}, {site.roles[0]}
          {guide.updated && guide.updated !== guide.date
            ? ` · Updated ${formatDate(guide.updated)}`
            : ""}
        </p>
      </header>

      <div className="guide-body px-4 py-10 md:px-10 md:py-14">
        <Markdown>{guide.body}</Markdown>
      </div>

      <aside className="border-t border-ink/40 bg-ink px-4 py-12 text-paper md:px-10">
        <p className="label opacity-70">Need a hand?</p>
        <p className="mt-4 max-w-xl text-2xl font-medium leading-snug tracking-[-0.02em] md:text-3xl">
          I can set this up on your Shopify store for you.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`About: ${guide.title}`)}`}
            className="label inline-flex h-11 items-center border border-paper px-5 transition-colors duration-300 hover:bg-paper hover:text-ink"
          >
            Email me
          </a>
          <Link
            href="/#work"
            className="label inline-flex h-11 items-center border border-paper/40 px-5 transition-colors duration-300 hover:border-paper"
          >
            See my work
          </Link>
        </div>
      </aside>
    </article>
  );
}
