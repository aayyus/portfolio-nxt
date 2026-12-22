"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { app, cartezy, fitlens, ravers } from "@/lib/site";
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
              <p className="mt-1.5 flex justify-between text-xs opacity-80">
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
            <p className="label opacity-75">{app.demo.kind} · 9 days</p>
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
            <p className="label opacity-75">Revenue per visitor</p>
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
                  <dt className="label opacity-75">{row.label}</dt>
                  <dd className="mt-2 text-lg font-semibold tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="label opacity-75">Funnel</p>
            <table className="mt-4 w-full text-sm tabular-nums">
              <thead>
                <tr className="label border-b border-ink/40 text-left opacity-75">
                  <th className="pb-2.5 font-normal">Step</th>
                  <th className="pb-2.5 text-right font-normal">A</th>
                  <th className="pb-2.5 text-right font-normal">B</th>
                </tr>
              </thead>
              <tbody>
                {funnel.map((row) => (
                  <tr key={row.step} className="border-b border-ink/20">
                    <td className="py-2.5">{row.step}</td>
                    <td className="py-2.5 text-right opacity-80">{row.a}</td>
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
        <p className="label opacity-75">Product page</p>
        <p className="mt-2.5 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{demo.product}</p>
        <p className="mt-1.5 text-sm opacity-80">{demo.variant}</p>

        <p className="label mt-7 opacity-75">Bundle &amp; save</p>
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
                    <span className="block text-xs opacity-80">{tier.note}</span>
                  </span>
                </span>
                <span className="text-right tabular-nums">
                  <span className="block font-semibold">{tier.total}</span>
                  {tier.was && <span className="block text-xs line-through opacity-75">{tier.was}</span>}
                </span>
              </div>
            );
          })}
        </div>
        <p className="label mt-4 flex h-11 items-center justify-center bg-ink text-paper">Add to cart</p>
      </div>

      {/* The cart */}
      <div className="hidden border-t border-ink/40 p-4 md:block md:border-t-0 md:p-7">
        <p className="label opacity-75">Your cart</p>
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

/**
 * Ravers' city page beside an event's ticket picker and the QR ticket it
 * issues. Sample data only: the live site has no events yet.
 */
function RaversScreen() {
  const { demo } = ravers;
  return (
    <div className="grid md:grid-cols-[1.1fr_1fr]" role="img" aria-label={demo.alt}>
      <div className="p-4 md:border-r md:border-ink/40 md:p-7">
        <p className="label opacity-75">What&apos;s on in</p>
        <p className="mt-2 text-4xl font-bold uppercase leading-[0.9] tracking-[-0.04em] md:text-6xl">
          {demo.city}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {demo.cities.map((c, i) => (
            <span
              key={c}
              className={cn(
                "label border px-2 py-1 text-[0.6rem]",
                i === 0 ? "border-ink bg-ink text-paper" : "border-ink/40"
              )}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 border-l border-t border-ink/40">
          {demo.categories.map((c, i) => (
            <p key={c} className="border-b border-r border-ink/40 px-3 py-3">
              <span className="label block text-[0.6rem] opacity-75">0{i + 1}</span>
              <span className="mt-1 block font-medium">{c}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="hidden border-t border-ink/40 p-4 md:block md:border-t-0 md:p-7">
        <p className="label opacity-75">Sample event</p>
        <p className="mt-2.5 text-xl font-semibold tracking-[-0.02em]">{demo.event.replace("Sample event: ", "")}</p>
        <p className="mt-1 text-sm opacity-80">{demo.when}</p>
        <ul className="mt-5 space-y-2">
          {demo.tickets.map((t) => {
            const on = t.left === "Selected";
            return (
              <li
                key={t.label}
                className={cn(
                  "flex items-center justify-between border px-4 py-3 text-sm",
                  on ? "border-ink bg-ink text-paper" : "border-ink/30 opacity-75"
                )}
              >
                <span>
                  <span className="block font-medium">{t.label}</span>
                  <span className="block text-xs opacity-80">{t.left}</span>
                </span>
                <span className="font-semibold tabular-nums">{t.price}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-5 flex items-center gap-4 border border-dashed border-ink/50 p-3">
          {/* A drawn stand-in for a QR code, not a real one */}
          <div className="grid h-16 w-16 shrink-0 grid-cols-5 gap-[2px]" aria-hidden>
            {"1110110101011101001110111".split("").map((b, i) => (
              <span key={i} className={b === "1" ? "bg-ink" : "bg-transparent"} />
            ))}
          </div>
          <p className="text-xs leading-relaxed opacity-80">
            Your ticket. Show this at the door; it scans even when the venue has no signal.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * FitLens' home screen in a phone outline, with made-up sample values. No
 * real health data, and nothing here gives medical advice.
 */
function FitLensScreen() {
  const meds = [
    { name: "Vitamin D", time: "8:00 am", done: true },
    { name: "Omega-3", time: "2:00 pm", done: false },
  ];
  const food = [
    { label: "Calories", now: 1240, goal: 2000, unit: "" },
    { label: "Protein", now: 48, goal: 70, unit: " g" },
    { label: "Salt", now: 3.1, goal: 5, unit: " g" },
  ];
  return (
    <div className="flex justify-center py-2 md:py-4" role="img" aria-label={fitlens.demo.alt}>
      <div className="w-[min(100%,20rem)] overflow-hidden rounded-[2.2rem] border-[6px] border-ink bg-paper p-4 shadow-[0_32px_64px_-32px_rgb(var(--ink)/0.55)]">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/80" />
        <p className="flex items-baseline justify-between">
          <span className="text-xl font-semibold tracking-[-0.03em]">Today</span>
          <span className="label text-[0.55rem] opacity-75">Sample data</span>
        </p>

        <p className="label mt-4 text-[0.6rem] opacity-75">Medicines</p>
        <ul className="mt-2 border-t border-ink/30">
          {meds.map((m) => (
            <li key={m.name} className="flex items-center justify-between border-b border-ink/20 py-2 text-sm">
              <span>
                <span className="block font-medium">{m.name}</span>
                <span className="block text-xs opacity-75">{m.time}</span>
              </span>
              <span
                className={cn(
                  "grid h-5 w-5 place-items-center rounded-full border text-[0.65rem]",
                  m.done ? "border-ink bg-ink text-paper" : "border-ink/50"
                )}
              >
                {m.done ? "✓" : ""}
              </span>
            </li>
          ))}
        </ul>

        <p className="label mt-4 text-[0.6rem] opacity-75">Food</p>
        <div className="mt-2 space-y-2.5">
          {food.map((f) => (
            <div key={f.label}>
              <p className="flex justify-between text-xs">
                <span>{f.label}</span>
                <span className="tabular-nums opacity-80">
                  {f.now.toLocaleString("en")}
                  {f.unit} / {f.goal.toLocaleString("en")}
                  {f.unit}
                </span>
              </p>
              <div className="mt-1 h-1.5 w-full bg-ink/15">
                <motion.div
                  className="h-full bg-ink"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(f.now / f.goal) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="label mt-4 text-[0.6rem] opacity-75">Water</p>
        <div className="mt-2 flex gap-1.5" aria-hidden>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className={cn("h-5 flex-1 border border-ink/50", i < 5 && "bg-ink/70")} />
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-ink px-4 py-3 text-paper">
          <p className="label text-[0.55rem] opacity-80">Voice</p>
          <p className="mt-1 text-sm">&ldquo;Log 2 glasses of water&rdquo;</p>
        </div>
        <div className="mx-auto mt-4 grid h-12 w-12 place-items-center rounded-full border-2 border-ink text-xs font-semibold">
          Scan
        </div>
      </div>
    </div>
  );
}

const APPS = [
  { ...app, link: app.url, linkLabel: `Visit ${app.domain}`, Screen: AppScreen },
  { ...cartezy, link: cartezy.url, linkLabel: `Visit ${cartezy.domain}`, Screen: CartezyScreen },
  { ...ravers, link: ravers.url, linkLabel: `See the demo at ${ravers.domain}`, Screen: RaversScreen },
  { ...fitlens, link: "", linkLabel: "", Screen: FitLensScreen },
];

/** The two Shopify apps link to the app developer page; the others don't. */
const SHOPIFY_APPS = new Set([app.name, cartezy.name]);

export default function App() {
  const [active, setActive] = useState(0);
  const current = APPS[active];
  const Screen = current.Screen;

  return (
    <section id="app" className="scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="My" word="apps" />

        {/* One tab per app; the window and the text below follow it */}
        <div
          role="tablist"
          aria-label="Apps I have built"
          className="grid grid-cols-2 border-l border-t border-ink/40 md:grid-cols-4"
          onKeyDown={(e) => {
            const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!step) return;
            e.preventDefault();
            const next = (active + step + APPS.length) % APPS.length;
            setActive(next);
            document.getElementById(`app-tab-${next}`)?.focus();
          }}
        >
          {APPS.map((a, i) => (
            <button
              key={a.name}
              type="button"
              role="tab"
              id={`app-tab-${i}`}
              aria-selected={i === active}
              aria-controls="app-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group/tab flex flex-col items-start justify-between gap-2 border-b border-r border-ink/40 px-4 py-4 text-left transition-colors duration-450 md:px-5 md:py-5",
                i === active ? "bg-ink text-paper" : "hover:bg-ink/[0.06]"
              )}
            >
              <span className="text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                {a.name.toLowerCase()}.
              </span>
              <span className="label hidden text-[0.6rem] opacity-80 sm:inline">{a.category}</span>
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
                {current.domain ? (
                  <WindowFrame address={current.domain}>
                    <Screen />
                  </WindowFrame>
                ) : (
                  <Screen />
                )}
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
              {current.link ? (
                <a
                  href={current.link}
                  target="_blank"
                  rel="noreferrer"
                  className="label group/app inline-flex h-11 items-center justify-between border border-paper/50 px-5 transition-colors duration-450 hover:bg-paper hover:text-ink"
                >
                  {current.linkLabel}
                  <span className="transition-transform duration-450 group-hover/app:translate-x-1">↗</span>
                </a>
              ) : (
                <p className="label inline-flex h-11 items-center border border-paper/30 px-5 opacity-75">
                  Personal app · not in an app store
                </p>
              )}
            </div>
            <div className="border-t border-ink/40 p-4 md:col-span-6 md:border-t-0 md:p-6">
              <p className="text-lg leading-relaxed md:text-xl">{current.intro}</p>
              <p className="mt-5 leading-relaxed opacity-80">{current.detail}</p>
              {SHOPIFY_APPS.has(current.name) && (
                <a
                  href="/shopify-app-developer"
                  className="mt-6 inline-block underline underline-offset-4 opacity-80 hover:opacity-100"
                >
                  Shopify app development: what I build →
                </a>
              )}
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
