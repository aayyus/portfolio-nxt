"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { app, cartezy } from "@/lib/site";
import { EASE, Frame, SectionTitle, Stage, WindowFrame } from "./ui";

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

/**
 * Cartezy's product-page bundle picker beside the cart it fills, rebuilt in
 * this site's colours from the demo on cartezy.store.
 */
function CartezyScreen() {
  const { demo } = cartezy;
  const [picked, setPicked] = useState(1);

  return (
    <div className="grid md:grid-cols-[1.35fr_1fr]" role="img" aria-label={demo.alt}>
      {/* Product page with the bundle picker */}
      <div className="p-4 md:border-r md:border-ink/40 md:p-7">
        <p className="label opacity-60">Product page</p>
        <p className="mt-2.5 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{demo.product}</p>
        <p className="mt-1.5 text-sm opacity-70">{demo.variant}</p>

        <p className="label mt-7 opacity-60">Bundle &amp; save</p>
        <div className="mt-3 space-y-2">
          {demo.tiers.map((tier, i) => {
            const on = i === picked;
            return (
              <div
                key={tier.label}
                onMouseEnter={() => setPicked(i)}
                className={cn(
                  "relative flex items-center justify-between gap-3 border px-4 py-3 transition-colors duration-300",
                  on ? "border-ink bg-ink text-paper" : "border-ink/40"
                )}
              >
                {tier.popular && (
                  <span
                    className={cn(
                      "label absolute -top-2 right-3 px-1.5 py-0.5 text-[0.55rem]",
                      on ? "bg-paper text-ink" : "bg-ink text-paper"
                    )}
                  >
                    Most popular
                  </span>
                )}
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid h-4 w-4 place-items-center rounded-full border",
                      on ? "border-paper" : "border-ink/60"
                    )}
                  >
                    {on && <span className="h-2 w-2 rounded-full bg-paper" />}
                  </span>
                  <span>
                    <span className="block font-medium">{tier.label}</span>
                    <span className="block text-xs opacity-70">{tier.note}</span>
                  </span>
                </span>
                <span className="text-right tabular-nums">
                  <span className="block font-semibold">{tier.total}</span>
                  {tier.was && <span className="block text-xs line-through opacity-60">{tier.was}</span>}
                </span>
              </div>
            );
          })}
        </div>
        <p className="label mt-4 flex h-11 items-center justify-center bg-ink text-paper">Add to cart</p>
      </div>

      {/* The cart */}
      <div className="hidden border-t border-ink/40 p-4 md:block md:border-t-0 md:p-7">
        <p className="label opacity-60">Your cart</p>
        <p className="mt-4 text-sm">{demo.goal.text}</p>
        <div className="mt-2.5 h-2 w-full border border-ink/40">
          <motion.div
            className="h-full bg-ink"
            initial={{ width: 0 }}
            whileInView={{ width: `${demo.goal.progress * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          />
        </div>
        <ul className="mt-6 border-t border-ink/40">
          {demo.cart.map((item) => (
            <li key={item.name} className="flex items-start justify-between gap-3 border-b border-ink/20 py-3.5">
              <span>
                <span className="block text-sm font-medium">{item.name}</span>
                <span className="label mt-1.5 inline-block border border-ink/40 px-1.5 py-1 text-[0.55rem]">
                  {item.note}
                </span>
              </span>
              <span className="text-sm font-semibold tabular-nums">{item.price}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between text-sm">
          <span className="opacity-70">Subtotal</span>
          <span className="font-semibold tabular-nums">$24.00</span>
        </p>
      </div>
    </div>
  );
}

const APPS = [
  { ...app, link: app.url, linkLabel: `Visit ${app.domain}`, Screen: AppScreen },
  { ...cartezy, link: cartezy.url, linkLabel: `Visit ${cartezy.domain}`, Screen: CartezyScreen },
];

export default function App() {
  const [active, setActive] = useState(0);
  const current = APPS[active];
  const Screen = current.Screen;

  return (
    <section id="app" className="scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="My" word="apps" />

        {/* One tab per app; the window and the text below follow it */}
        <div role="tablist" aria-label="My Shopify apps" className="grid grid-cols-2 border-b border-ink/40">
          {APPS.map((a, i) => (
            <button
              key={a.name}
              type="button"
              role="tab"
              id={`app-tab-${i}`}
              aria-selected={i === active}
              aria-controls="app-panel"
              onClick={() => setActive(i)}
              className={cn(
                "group/tab flex items-baseline justify-between gap-3 px-4 py-4 text-left transition-colors duration-450 md:px-6 md:py-5",
                i === 0 && "border-r border-ink/40",
                i === active ? "bg-ink text-paper" : "hover:bg-ink/[0.06]"
              )}
            >
              <span className="text-2xl font-semibold tracking-[-0.04em] md:text-4xl">
                {a.name.toLowerCase()}.
              </span>
              <span className="label hidden opacity-70 sm:inline">{a.category}</span>
            </button>
          ))}
        </div>

        <div id="app-panel" role="tabpanel" aria-labelledby={`app-tab-${active}`}>
          <Stage className="border-b border-ink/40">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <WindowFrame address={current.domain}>
                  <Screen />
                </WindowFrame>
              </motion.div>
            </AnimatePresence>
          </Stage>

          <div className="grid border-b border-ink/40 md:grid-cols-10">
            <div className="flex flex-col justify-between gap-8 bg-ink p-5 text-paper md:col-span-4 md:p-6">
              <div>
                <p className="label opacity-75">{current.category}</p>
                <h3 className="display-title mt-6 pb-[0.15em] text-[clamp(3rem,7vw,5rem)]">
                  {current.name.toLowerCase()}.
                </h3>
              </div>
              <a
                href={current.link}
                target="_blank"
                rel="noreferrer"
                className="label group/app inline-flex h-11 items-center justify-between border border-paper/50 px-5 transition-colors duration-450 hover:bg-paper hover:text-ink"
              >
                {current.linkLabel}
                <span className="transition-transform duration-450 group-hover/app:translate-x-1">↗</span>
              </a>
            </div>
            <div className="border-t border-ink/40 p-4 md:col-span-6 md:border-t-0 md:p-6">
              <p className="text-lg leading-relaxed md:text-xl">{current.intro}</p>
              <p className="mt-5 leading-relaxed opacity-80">{current.detail}</p>
              <a
                href="/shopify-app-developer"
                className="mt-6 inline-block underline underline-offset-4 opacity-80 hover:opacity-100"
              >
                Shopify app development: what I build →
              </a>
              <ul className="mt-8 border-t border-ink/40">
                {current.facts.map((fact) => (
                  <li key={fact} className="border-b border-ink/40 py-3 text-sm last:border-b-0">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Frame>
    </section>
  );
}
