"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { app, cartezy, fitlens, ravers } from "@/lib/site";
import { EASE, Frame, SectionTitle, Stage, WindowFrame } from "./ui";

const FITLENS_SHOTS = [
  {
    src: "/apps/fitlens-1.jpg",
    alt: "FitLens home screen: food today, steps, the assistant and today's medicine doses",
  },
  {
    src: "/apps/fitlens-2.jpg",
    alt: "FitLens food screen: calories, macros, sugar, salt and minerals eaten today",
  },
  {
    src: "/apps/fitlens-3.jpg",
    alt: "FitLens health screen: steps today, the last 7 days and water glasses",
  },
  {
    src: "/apps/fitlens-4.jpg",
    alt: "FitLens checking a photo estimate: french fries, ketchup and mayonnaise with grams and portion buttons",
  },
];

/** FitLens screenshots in a phone outline, rotating every few seconds. */
function FitLensScreen() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const t = setInterval(
      () => setI((n) => (n + 1) % FITLENS_SHOTS.length),
      3500,
    );
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div
      className="flex flex-col items-center gap-5 py-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[924/1880] w-[min(78vw,300px)] overflow-hidden rounded-[2.5rem] border-[6px] border-ink bg-paper shadow-xl">
        {FITLENS_SHOTS.map((s, n) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            sizes="300px"
            quality={90}
            aria-hidden={n !== i}
            className={cn(
              "object-cover transition-opacity duration-700",
              n === i ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>
      <div className="flex gap-2" aria-label="FitLens screens">
        {FITLENS_SHOTS.map((s, n) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Show screen ${n + 1} of ${FITLENS_SHOTS.length}`}
            aria-current={n === i}
            onClick={() => setI(n)}
            className="grid h-6 w-6 place-items-center"
          >
            <span
              className={cn(
                "block h-2 rounded-full bg-ink transition-all",
                n === i ? "w-6" : "w-2 opacity-40",
              )}
            />
          </button>
        ))}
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

  const [muted, setMuted] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) video.play().catch(() => {});
  };

  const fullScreen = () => {
    const video = ref.current as
      (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!video) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (video.requestFullscreen) video.requestFullscreen();
    else video.webkitEnterFullscreen?.();
  };

  const btn =
    "grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

  return (
    <div ref={box} className="relative">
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
      <div className="absolute right-3 top-3 flex gap-2">
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!muted}
          className={btn}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
            {muted ? (
              <path d="m16 9 5 6m0-6-5 6" />
            ) : (
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            )}
          </svg>
        </button>
        <button
          type="button"
          onClick={fullScreen}
          aria-label="Watch full screen"
          className={btn}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
          </svg>
        </button>
      </div>
    </div>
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
