import React from "react";
import { SiMeta, SiShopify } from "react-icons/si";
import { LuMail, LuTrendingUp } from "react-icons/lu";
import { cn } from "@/lib/utils";
import { services } from "@/lib/site";
import { Frame, Reveal, SectionTitle } from "./ui";

const ICONS = [SiShopify, LuMail, SiMeta, LuTrendingUp];

/** What can be hired, in plain words: a 2×2 grid on an inverted band. */
export default function Services() {
  return (
    <section id="services" className="band scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="What I" word="do" />
        <ul className="grid border-b border-ink/40 md:grid-cols-2">
          {services.map((service, i) => (
            <li
              key={service.title}
              className={cn(
                "group flex min-h-[15rem] flex-col justify-between gap-10 p-4 transition-colors duration-450 hover:bg-ink hover:text-paper md:p-6",
                i % 2 === 0 && "md:border-r md:border-ink/40",
                i < services.length - 1 && "border-b border-ink/40",
                i >= services.length - 2 && "md:border-b-0"
              )}
            >
              <span className="flex items-start justify-between">
                <span className="label tabular-nums opacity-50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {React.createElement(ICONS[i] ?? LuTrendingUp, {
                  "aria-hidden": true,
                  className:
                    "h-7 w-7 opacity-80 transition-transform duration-600 ease-out-expo group-hover:-rotate-6 group-hover:scale-110",
                })}
              </span>
              <Reveal delay={(i % 2) * 0.08}>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed opacity-80">{service.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  );
}
