"use client";

import React from "react";
import { motion } from "framer-motion";
import { app } from "@/lib/site";
import { EASE, Frame, Reveal, RollButton, SectionTitle } from "./ui";

/** A bar that grows to its share of the larger value when scrolled into view. */
function Bar({ share, solid, delay }: { share: number; solid?: boolean; delay: number }) {
  return (
    <div className="h-9 w-full border border-ink/40">
      <motion.div
        className={solid ? "h-full bg-ink" : "h-full bg-ink/25"}
        initial={{ width: 0 }}
        whileInView={{ width: `${share * 100}%` }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      />
    </div>
  );
}

/**
 * The app's result screen, rebuilt in this site's own colours. Figures are
 * the demo test shown on croezy.store, and the header says so.
 */
function ResultCard() {
  const { control, variant } = app.demo;
  const top = Math.max(control.value, variant.value);
  const lift = Math.round((variant.value / control.value - 1) * 100);

  return (
    <div className="flex h-full flex-col" role="img" aria-label={app.demo.alt}>
      <div className="label flex items-center justify-between gap-4 border-b border-ink/40 px-4 py-4 md:px-6">
        <span>{app.name} · Demo test</span>
        <span className="opacity-60">{app.demo.kind}</span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-10 p-4 md:p-6">
        <div>
          <p className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{app.demo.title}</p>
          <p className="mt-3 inline-flex items-center gap-2 bg-ink px-3 py-1.5 text-sm text-paper">
            <span aria-hidden>✓</span> Winning variant found
          </p>
        </div>

        <div>
          <p className="label opacity-60">Revenue per visitor</p>
          <div className="mt-4 space-y-3">
            {[control, variant].map((group, i) => (
              <div key={group.letter} className="grid grid-cols-[1.5rem_1fr_4.5rem] items-center gap-3">
                <span className="label">{group.letter}</span>
                <Bar share={group.value / top} solid={i === 1} delay={0.15 + i * 0.2} />
                <span className="text-right text-lg font-semibold tabular-nums">
                  ${group.value.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm opacity-80">
            B ({variant.label}) is {lift}% higher than A ({control.label})
          </p>
        </div>

        <dl className="grid grid-cols-2 border-t border-ink/40 pt-5">
          {app.demo.readiness.map((row) => (
            <div key={row.label}>
              <dt className="label opacity-60">{row.label}</dt>
              <dd className="mt-2 text-lg font-semibold tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <section id="app" className="scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="My" word="app" />
        <div className="grid border-b border-ink/40 md:grid-cols-10">
          <div className="flex flex-col justify-between gap-10 border-b border-ink/40 p-4 md:col-span-4 md:border-b-0 md:border-r md:p-6 md:pb-10">
            <div>
              <Reveal>
                <p className="label opacity-70">{app.category}</p>
                <h3 className="display-title mt-4 pb-[0.15em] text-[clamp(3rem,7vw,5rem)]">
                  {app.name.toLowerCase()}.
                </h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed md:text-xl">{app.intro}</p>
                <p className="mt-5 leading-relaxed opacity-80">{app.detail}</p>
              </Reveal>
            </div>
            <div>
              <ul className="border-t border-ink/40">
                {app.facts.map((fact) => (
                  <li key={fact} className="border-b border-ink/40 py-3 text-sm">
                    {fact}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <RollButton href={app.url}>Visit {app.domain} ↗</RollButton>
              </div>
            </div>
          </div>
          <div className="md:col-span-6">
            <ResultCard />
          </div>
        </div>
      </Frame>
    </section>
  );
}
