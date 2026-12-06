"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { industries } from "@/lib/data/industries";
import { businessFunctions, functionalExpertise } from "@/lib/data/company";
import { intros } from "@/lib/data/story";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * S-05 Industries, as a key plan. Desktop: an index of the six sectors beside
 * a framed site photograph; a small key plan marks which sector is showing,
 * as drawing sets mark the area a sheet covers. Mobile: every sector listed
 * with its photograph, nothing behind interaction. Then the functional
 * expertise and business functions RMines recruits for, as a schedule.
 */
export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section id="industries" aria-labelledby="industries-title" className="section-y relative bg-navy-deep text-white">
      <div className="container-x">
        <SheetStrip id="industries" dark />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SheetTitle id="industries-title" lines={intros.industries.title} dark className="lg:col-span-8" />
          <p className="max-w-sm leading-relaxed text-white/65 lg:col-span-4 lg:pb-2">{intros.industries.body}</p>
        </div>

        {/* Desktop: index + photograph */}
        <div className="mt-16 hidden gap-10 lg:grid lg:grid-cols-12">
          <ol className="border-t border-white/15 lg:col-span-5">
            {industries.map((ind, i) => {
              const on = i === active;
              return (
                <li key={ind.id} className="border-b border-white/15">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    aria-controls="industry-photo"
                    className="grid w-full grid-cols-[2.5rem_1fr] gap-x-3 py-5 text-left"
                  >
                    <span className={cn("annot pt-2 tabular-nums transition-colors", on ? "text-gold" : "text-white/40")}>{pad(i + 1)}</span>
                    <span>
                      <span className={cn("block font-display text-2xl font-medium tracking-[-0.02em] transition-colors", on ? "text-white" : "text-white/55")}>
                        {ind.name}
                      </span>
                      <span
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="overflow-hidden">
                          <span className="block max-w-md pt-2 text-[0.95rem] leading-relaxed text-white/70">{ind.description}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <figure id="industry-photo" className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border border-white/20 bg-navy">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={current.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease }}
                >
                  <Image src={current.image} alt={current.imageAlt} fill sizes="(min-width: 1024px) 52vw, 1px" className="object-cover" style={{ objectPosition: current.focus }} />
                </motion.div>
              </AnimatePresence>
              <KeyPlan active={active} />
            </div>
            <figcaption className="annot mt-3 text-white/55" aria-live="polite">
              Photo {pad(active + 1)} · {current.name}
            </figcaption>
          </figure>
        </div>

        {/* Mobile / tablet: everything listed */}
        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:hidden">
          {industries.map((ind, i) => (
            <li key={ind.id}>
              <div className="relative aspect-[2/1] overflow-hidden border border-white/20 sm:aspect-[16/10]">
                <Image src={ind.image} alt={ind.imageAlt} fill sizes="(min-width: 640px) 46vw, 92vw" className="object-cover" style={{ objectPosition: ind.focus }} />
              </div>
              <p className="annot mt-4 text-gold">{pad(i + 1)}</p>
              <h3 className="mt-1 font-display text-xl font-medium">{ind.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/70">{ind.description}</p>
            </li>
          ))}
        </ol>

        {/* Schedule of the roles RMines recruits for */}
        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-2 md:gap-16 lg:mt-20">
          {[
            { title: "Functional expertise", items: functionalExpertise },
            { title: "Business functions", items: businessFunctions },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="annot text-gold">{group.title}</h3>
              <ul className="mt-4 border-t border-white/10">
                {group.items.map((item, i) => (
                  <li key={item} className="flex gap-4 border-b border-white/10 py-2.5 text-[0.95rem] text-white/85">
                    <span className="w-6 text-xs text-white/35 tabular-nums">{pad(i + 1)}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Key plan: six cells, one per sector; the one on show is filled. */
function KeyPlan({ active }: { active: number }) {
  return (
    <div aria-hidden className="absolute top-3 right-3 border border-white/40 bg-navy-deep/80 p-1.5">
      <p className="annot mb-1 text-[0.55rem] text-white/60">Key plan</p>
      <div className="grid grid-cols-3 gap-px">
        {industries.map((ind, i) => (
          <span key={ind.id} className={cn("size-3.5 border border-white/40 transition-colors", i === active ? "bg-gold" : "bg-transparent")} />
        ))}
      </div>
    </div>
  );
}
