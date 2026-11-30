import React from "react";
import { faqs } from "@/lib/faq";
import { Frame, SectionTitle } from "./ui";

/** Plain <details> rows: the answers are in the HTML, so search engines read them. */
export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="Common" word="questions" className="border-b-0" />
      </Frame>
      <ul className="border-t border-ink/40">
        {faqs.map((item, i) => (
          <li key={item.q} className="border-b border-ink/40">
            <details className="group">
              <summary className="grid cursor-pointer list-none grid-cols-4 transition-colors duration-450 hover:bg-ink hover:text-paper md:grid-cols-12 [&::-webkit-details-marker]:hidden">
                <span className="label col-span-1 p-4 tabular-nums opacity-60 md:py-8">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-3 flex items-center justify-between gap-4 border-l border-ink/40 p-4 text-xl font-semibold tracking-[-0.03em] md:col-span-11 md:px-6 md:py-8 md:text-3xl">
                  {item.q}
                  <span
                    aria-hidden
                    className="text-2xl transition-transform duration-450 group-open:rotate-45"
                  >
                    +
                  </span>
                </h3>
              </summary>
              <div className="grid grid-cols-4 md:grid-cols-12">
                <p className="col-span-3 col-start-2 border-l border-t border-ink/40 p-4 leading-relaxed opacity-80 md:col-span-7 md:px-6 md:py-8 md:text-lg">
                  {item.a}
                </p>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}
