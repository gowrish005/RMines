"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { approach } from "@/lib/data/company";
import { intros } from "@/lib/data/story";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
import { useMotionEnabled } from "./story/scroll";

/**
 * S-06 How we work, as a surveyor's traverse: one route through four
 * stations, each a published stage of the RMines approach. The route is
 * drawn as the reader moves along it; under reduced motion it is complete.
 */
export function Approach() {
  const ref = useRef<HTMLOListElement>(null);
  const on = useMotionEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <section id="approach" aria-labelledby="approach-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <SheetStrip id="approach" />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SheetTitle id="approach-title" lines={intros.approach.title} className="lg:col-span-8" />
          <p className="max-w-sm leading-relaxed text-muted lg:col-span-4 lg:pb-2">{intros.approach.body}</p>
        </div>

        <ol ref={ref} className="relative mt-16 grid gap-12 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* The route: horizontal on desktop, vertical below */}
          <span aria-hidden className="absolute top-5 bottom-5 left-5 w-px bg-navy/20 lg:hidden">
            <motion.span className="block size-full origin-top bg-green-deep" style={on ? { scaleY: scrollYProgress } : undefined} />
          </span>
          <span aria-hidden className="absolute top-5 right-0 left-5 hidden h-px bg-navy/20 lg:block">
            <motion.span className="block size-full origin-left bg-green-deep" style={on ? { scaleX: scrollYProgress } : undefined} />
          </span>

          {approach.map((stage, i) => (
            <li key={stage.step} className="relative grid grid-cols-[2.5rem_1fr] gap-5 lg:grid-cols-1 lg:gap-6">
              <span className="relative grid size-10 place-items-center rounded-full border-2 border-navy bg-offwhite font-display text-sm font-semibold text-navy-deep tabular-nums">
                {i + 1}
              </span>
              <div>
                <p className="annot text-gold-deep">Station {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-navy-deep">{stage.step}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-muted">{stage.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
