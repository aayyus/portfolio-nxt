"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { app, cartezy, fitlens, ravers } from "@/lib/site";
import { EASE, Frame, SectionTitle, Stage, WindowFrame } from "./ui";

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
    <div
      className="flex justify-center py-2 md:py-4"
      role="img"
      aria-label={fitlens.demo.alt}
    >
      <div className="w-[min(100%,20rem)] overflow-hidden rounded-[2.2rem] border-[6px] border-ink bg-paper p-4 shadow-[0_32px_64px_-32px_rgb(var(--ink)/0.55)]">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/80" />
        <p className="flex items-baseline justify-between">
          <span className="text-xl font-semibold tracking-[-0.03em]">
            Today
          </span>
          <span className="label text-[0.55rem] opacity-75">Sample data</span>
        </p>

        <p className="label mt-4 text-[0.6rem] opacity-75">Medicines</p>
        <ul className="mt-2 border-t border-ink/30">
          {meds.map((m) => (
            <li
              key={m.name}
              className="flex items-center justify-between border-b border-ink/20 py-2 text-sm"
            >
              <span>
                <span className="block font-medium">{m.name}</span>
                <span className="block text-xs opacity-75">{m.time}</span>
              </span>
              <span
                className={cn(
                  "grid h-5 w-5 place-items-center rounded-full border text-[0.65rem]",
                  m.done ? "border-ink bg-ink text-paper" : "border-ink/50",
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
            <span
              key={i}
              className={cn(
                "h-5 flex-1 border border-ink/50",
                i < 5 && "bg-ink/70",
              )}
            />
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

/**
 * A muted promo film that plays on a loop only while it is on screen. It
 * downloads nothing until then (the poster shows first), and people who ask
 * for reduced motion get the poster with play controls instead.
 */
function PromoVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => setStill(true));
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      controls={still}
      aria-label={label}
      className="block aspect-video h-auto w-full bg-ink/10"
    />
  );
}

const APPS = [
  { ...app, link: app.url, linkLabel: `Visit ${app.domain}`, Screen: null },
  {
    ...cartezy,
    link: cartezy.url,
    linkLabel: `Visit ${cartezy.domain}`,
    Screen: null,
  },
  {
    ...ravers,
    link: ravers.url,
    linkLabel: `See the demo at ${ravers.domain}`,
    Screen: null,
  },
  // No screenshot yet: a drawn screen with sample data stands in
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
            const step =
              e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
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
                i === active ? "bg-ink text-paper" : "hover:bg-ink/[0.06]",
              )}
            >
              <span className="text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                {a.name.toLowerCase()}.
              </span>
              <span className="label hidden text-[0.6rem] opacity-80 sm:inline">
                {a.category}
              </span>
            </button>
          ))}
        </div>

        <div
          id="app-panel"
          role="tabpanel"
          aria-labelledby={`app-tab-${active}`}
        >
          <Stage className="border-b border-ink/40">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {"shot" in current && current.shot ? (
                  <WindowFrame address={current.shot.address}>
                    {current.shot.video ? (
                      <PromoVideo
                        src={current.shot.video}
                        poster={current.shot.src}
                        label={current.shot.alt}
                      />
                    ) : (
                      <Image
                        src={current.shot.src}
                        alt={current.shot.alt}
                        width={current.shot.width}
                        height={current.shot.height}
                        sizes="(max-width: 768px) 95vw, 72vw"
                        quality={90}
                        className="block h-auto w-full"
                      />
                    )}
                  </WindowFrame>
                ) : Screen ? (
                  <Screen />
                ) : null}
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
                  <span className="transition-transform duration-450 group-hover/app:translate-x-1">
                    ↗
                  </span>
                </a>
              ) : (
                <p className="label inline-flex h-11 items-center border border-paper/30 px-5 opacity-75">
                  Personal app · not in an app store
                </p>
              )}
            </div>
            <div className="border-t border-ink/40 p-4 md:col-span-6 md:border-t-0 md:p-6">
              <p className="text-lg leading-relaxed md:text-xl">
                {current.intro}
              </p>
              <p className="mt-5 leading-relaxed opacity-80">
                {current.detail}
              </p>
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
                  <li
                    key={fact}
                    className="border-b border-ink/40 py-3 text-sm last:border-b-0"
                  >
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
