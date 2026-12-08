import React from "react";
import { cn } from "@/lib/utils";
import { getIcon } from "@/lib/icons";
import type { Skill } from "@/lib/types";
import { Frame, SectionTitle } from "./ui";

/**
 * A compact grid of tiles on the shared rails: icon, name and a line on
 * what it's used for. Tiles flip to ink on hover.
 */
export default function Stack({ skills }: { skills: Skill[] }) {
  return (
    <section id="stack" className="scroll-mt-16">
      <Frame>
        <SectionTitle eyebrow="My" word="stack" />
        <ul className="grid grid-cols-1 border-b border-ink/40 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, i) => {
            const Icon = getIcon(skill.icon);
            return (
              <li
                key={skill.id}
                className={cn(
                  "group flex min-h-[11rem] flex-col justify-between gap-6 border-ink/40 p-4 transition-colors duration-450 hover:bg-ink hover:text-paper md:p-6",
                  // Hairlines between tiles at each column count
                  "border-b last:border-b-0",
                  "sm:border-r sm:[&:nth-child(2n)]:border-r-0",
                  "lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0",
                  // No bottom line on the last row (the list draws its own)
                  skills.length % 2 === 0 && "sm:[&:nth-last-child(-n+2)]:border-b-0",
                  skills.length % 3 === 0 && "lg:[&:nth-last-child(-n+3)]:border-b-0"
                )}
              >
                <span className="flex items-start justify-between">
                  <span className="label tabular-nums opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon
                    aria-hidden
                    className="h-7 w-7 transition-transform duration-600 ease-out-expo group-hover:-rotate-12 group-hover:scale-110"
                  />
                </span>
                <span>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-3xl">{skill.text}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">{skill.description}</p>
                </span>
              </li>
            );
          })}
        </ul>
      </Frame>
    </section>
  );
}
