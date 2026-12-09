"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { app } from "@/lib/site";
import { EASE, Frame, Reveal, RollButton, SectionTitle, Stage, WindowFrame } from "./ui";

/** A bar that grows to its share of the larger value when scrolled into view. */
function Bar({ share, solid, delay }: { share: number; solid?: boolean; delay: number }) {
  return (
    <div className="h-8 w-full border border-ink/40 md:h-9">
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
 * The app's own screen, rebuilt in this site's colours: the list of tests
 * on the left, the open test's result on the right. Figures are the demo
 * store shown on croezy.store, and the window says so.
 */
function AppScreen() {
  const { control, variant, tests, funnel, readiness } = app.demo;
  const top = Math.max(control.value, variant.value);
  const lift = Math.round((variant.value / control.value - 1) * 100);

  return (
    <div className="grid md:grid-cols-[15rem_1fr]" role="img" aria-label={app.demo.alt}>
      {/* Test list (wide screens only) */}
      <div className="hidden border-r border-ink/40 md:block">
        <p className="label flex justify-between border-b border-ink/40 px-4 py-3.5">
          <span>Tests</span>
          <span className="opacity-60">Demo store</span>
        </p>
        <ul>
          {tests.map((test, i) => (
            <li
              key={test.name}
              className={cn(
                "border-b border-ink/20 px-4 py-3",
                i === 0 && "bg-ink text-paper"
              )}
            >
              <p className="truncate text-sm font-medium">{test.name}</p>
              <p className="mt-1.5 flex justify-between text-xs opacity-70">
                <span>{test.kind}</span>
                <span>{test.status}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* The open test */}
      <div className="p-4 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="label opacity-60">{app.demo.kind} · 9 days</p>
            <p className="mt-2.5 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
              {app.demo.title}
            </p>
          </div>
          <p className="inline-flex items-center gap-2 bg-ink px-3 py-1.5 text-sm text-paper">
            <span aria-hidden>✓</span> Winning variant found
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
          <div>
            <p className="label opacity-60">Revenue per visitor</p>
            <div className="mt-4 space-y-3">
              {[control, variant].map((group, i) => (
                <div key={group.letter} className="grid grid-cols-[1rem_1fr_3.75rem] items-center gap-3">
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
            <dl className="mt-7 grid grid-cols-2 border-t border-ink/40 pt-5">
              {readiness.map((row) => (
                <div key={row.label}>
                  <dt className="label opacity-60">{row.label}</dt>
                  <dd className="mt-2 text-lg font-semibold tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="label opacity-60">Funnel</p>
            <table className="mt-4 w-full text-sm tabular-nums">
              <thead>
                <tr className="label border-b border-ink/40 text-left opacity-60">
                  <th className="pb-2.5 font-normal">Step</th>
                  <th className="pb-2.5 text-right font-normal">A</th>
                  <th className="pb-2.5 text-right font-normal">B</th>
                </tr>
              </thead>
              <tbody>
                {funnel.map((row) => (
                  <tr key={row.step} className="border-b border-ink/20">
                    <td className="py-2.5">{row.step}</td>
                    <td className="py-2.5 text-right opacity-70">{row.a}</td>
                    <td className="py-2.5 text-right font-semibold">{row.b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <section id="app" className="scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="My" word="app" />

        <Stage className="border-b border-ink/40">
          <Reveal>
            <WindowFrame address={app.domain}>
              <AppScreen />
            </WindowFrame>
          </Reveal>
        </Stage>

        <div className="grid border-b border-ink/40 md:grid-cols-10">
          <div className="flex flex-col justify-between gap-8 bg-ink p-5 text-paper md:col-span-4 md:p-6">
            <div>
              <p className="label opacity-75">{app.category}</p>
              <h3 className="display-title mt-6 pb-[0.15em] text-[clamp(3rem,7vw,5rem)]">
                {app.name.toLowerCase()}.
              </h3>
            </div>
            <a
              href={app.url}
              target="_blank"
              rel="noreferrer"
              className="label group/app inline-flex h-11 items-center justify-between border border-paper/50 px-5 transition-colors duration-450 hover:bg-paper hover:text-ink"
            >
              Visit {app.domain}
              <span className="transition-transform duration-450 group-hover/app:translate-x-1">↗</span>
            </a>
          </div>
          <div className="border-t border-ink/40 p-4 md:col-span-6 md:border-t-0 md:p-6">
            <Reveal>
              <p className="text-lg leading-relaxed md:text-xl">{app.intro}</p>
              <p className="mt-5 leading-relaxed opacity-80">{app.detail}</p>
            </Reveal>
            <a
              href="/shopify-app-developer"
              className="mt-6 inline-block underline underline-offset-4 opacity-80 hover:opacity-100"
            >
              Shopify app development: what I build →
            </a>
            <ul className="mt-8 border-t border-ink/40">
              {app.facts.map((fact) => (
                <li key={fact} className="border-b border-ink/40 py-3 text-sm last:border-b-0">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Frame>
    </section>
  );
}
