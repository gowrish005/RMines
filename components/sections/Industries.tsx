"use client";

import Image from "next/image";
import { useState } from "react";
import { industries } from "@/lib/data/industries";
import { functionalExpertise, businessFunctions } from "@/lib/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * Desktop: expanding photographic panels (hover / focus to expand).
 * Tablet: two-column mosaic. Mobile: stacked editorial cards.
 */
export function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="section-y relative overflow-hidden bg-navy-deep text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 left-1/2 size-[50rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(21_148_71/0.16),transparent_60%)]"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="industries-title"
            tone="dark"
            eyebrow="Industries We Serve"
            title={
              <>
                Deep industry understanding. <span className="text-green-bright">Better hiring outcomes.</span>
              </>
            }
          />
          <p className="max-w-sm text-white/65 lg:pb-2">
            We focus where we know the work — the built environment and the industries that power it.
          </p>
        </div>

        {/* Desktop expanding panels */}
        <Reveal className="mt-16 hidden h-[34rem] gap-3 lg:flex">
          {industries.map((ind, i) => {
            const isActive = i === active;
            return (
              <button
                key={ind.id}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                aria-label={`${ind.name}: ${ind.description}`}
                className={cn(
                  "group relative overflow-hidden rounded-[var(--radius-card)] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isActive ? "flex-[4.2]" : "flex-[1]",
                )}
              >
                <Image
                  src={ind.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 1px"
                  className={cn(
                    "object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isActive ? "scale-100" : "scale-110 grayscale-[35%]",
                  )}
                  style={{ objectPosition: ind.focus }}
                />
                <div
                  className={cn(
                    "absolute inset-0 transition-colors duration-700",
                    isActive
                      ? "bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent"
                      : "bg-navy-deep/55",
                  )}
                />
                <span className="absolute top-5 left-5 text-xs font-medium text-white/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Collapsed vertical label */}
                <span
                  className={cn(
                    "absolute bottom-6 left-1/2 origin-center -translate-x-1/2 whitespace-nowrap font-display text-lg font-medium transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180",
                    isActive ? "opacity-0" : "opacity-100",
                  )}
                >
                  {ind.name}
                </span>

                {/* Expanded content */}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 block p-8 transition-all duration-500",
                    isActive ? "translate-y-0 opacity-100 delay-200" : "translate-y-6 opacity-0",
                  )}
                >
                  <span className="mb-4 block h-px w-12 bg-gold" />
                  <span className="block font-display text-[1.9rem] leading-tight font-medium">{ind.name}</span>
                  <span className="mt-3 block max-w-md text-[0.95rem] leading-relaxed text-white/75">
                    {ind.description}
                  </span>
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Mobile & tablet */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.id} delay={(i % 2) * 0.06}>
              <article className="group relative overflow-hidden rounded-[var(--radius-card)]">
                <div className="relative aspect-[16/11]">
                  <Image
                    src={ind.image}
                    alt={ind.imageAlt}
                    fill
                    sizes="(min-width: 640px) 46vw, 92vw"
                    className="object-cover"
                    style={{ objectPosition: ind.focus }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-medium text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-display text-xl font-medium">{ind.name}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-white/75">{ind.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* Functional depth from the company profile */}
        <div className="mt-16 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-2 md:gap-16">
          {[
            { title: "Functional expertise", items: functionalExpertise },
            { title: "Business functions", items: businessFunctions },
          ].map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.08}>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-colors hover:border-green-bright hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
