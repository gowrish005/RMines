"use client";

import { useRef, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { principles, type Stratum } from "@/lib/data/story";
import { sheetNo } from "@/lib/data/navigation";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
import { useMotionEnabled } from "./scroll";

const tint: Record<Stratum["hatch"], number> = { bedding: 50, cross: 28, diagonal: 66, stipple: 38 };

/**
 * S-03 Principles. Section A–A: four layers, one per principle, each in its
 * own drafting hatch, beside a log column that describes it in words we
 * already use. A borehole is sunk through all four as the reader descends,
 * and a callout points down to the foundations on S-09.
 */
export function PrinciplesSheet() {
  const ref = useRef<HTMLOListElement>(null);
  const on = useMotionEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 70%"] });

  return (
    <section id="philosophy" aria-labelledby="principles-title" className="relative bg-offwhite">
      {/* The soil the S-02 plan folded into */}
      <div aria-hidden className="hatch-stipple h-10 border-t border-navy bg-gold-soft/30 text-navy/30 sm:h-14" />

      <div className="container-x pt-16 pb-14 lg:pt-20 lg:pb-16">
        <SheetStrip id="philosophy" />
        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <SheetTitle id="principles-title" lines={[principles.title]} className="max-w-xl" />
          <p className="max-w-md leading-relaxed text-muted">{principles.intro}</p>
        </div>
      </div>

      <ol ref={ref} className="relative border-t border-navy">
        {principles.layers.map((layer, i) => (
          <Layer key={layer.principle} layer={layer} index={i} on={on} />
        ))}
        <li aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="container-x relative h-full">
            <span className="annot absolute -top-7 left-[46%] -translate-x-1/2 text-muted">{principles.borehole}</span>
            <motion.span
              className="absolute inset-y-0 left-[46%] w-3 -translate-x-1/2 border-x border-navy/60 bg-offwhite"
              style={on ? { scaleY: scrollYProgress, originY: 0 } : undefined}
            />
          </div>
        </li>
      </ol>

      {/* Cross-reference, as drawing sets refer to other sheets */}
      <div className="border-t border-navy">
        <div className="container-x py-8">
          <a href={principles.foundation.href} className="group inline-flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full border border-navy text-center leading-none">
              <span className="block border-b border-navy/40 px-1 pb-1 text-[0.6rem] font-semibold text-muted">REF</span>
              <span className="block pt-1 text-[0.7rem] font-bold text-navy-deep">{sheetNo("values")}</span>
            </span>
            <span>
              <span className="annot block text-gold-deep">{principles.foundation.label}</span>
              <span className="mt-1 flex items-center gap-2 font-display text-lg font-medium text-navy-deep underline decoration-gold underline-offset-[5px]">
                {principles.foundation.text}
                <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Layer({ layer, index, on }: { layer: Stratum; index: number; on: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "start 45%"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);

  return (
    <li ref={ref} className="relative lg:flex lg:min-h-[calc(var(--depth)*12.5rem)]" style={{ "--depth": layer.depth } as CSSProperties}>
      <motion.div
        aria-hidden
        className={`hatch-${layer.hatch} absolute inset-x-0 top-0 h-24 text-navy/25 lg:inset-y-0 lg:h-auto`}
        style={{
          backgroundColor: `color-mix(in oklab, var(--color-gold-soft) ${tint[layer.hatch]}%, var(--color-offwhite))`,
          clipPath: on ? clip : undefined,
        }}
      />
      {index > 0 && <Contact />}

      <div className="container-x relative lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="flex h-24 items-end pb-3 lg:col-span-6 lg:h-auto lg:items-center lg:pb-0">
          <h3 className="flex items-baseline gap-3 border border-navy/35 bg-offwhite px-3 py-1.5 lg:px-4 lg:py-2">
            <span className="text-[0.65rem] font-semibold text-green-deep tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span className="font-display text-xl font-medium tracking-[-0.02em] text-navy-deep lg:text-3xl">{layer.principle}</span>
          </h3>
        </div>
        <div className="bg-offwhite pt-6 pb-12 lg:col-span-5 lg:col-start-8 lg:flex lg:flex-col lg:justify-center lg:border-x lg:border-navy/25 lg:px-8 lg:py-10">
          <p className="font-display text-xl leading-snug font-medium text-navy-deep lg:text-2xl">{layer.statement}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{layer.detail}</p>
          <p className="annot mt-4 tracking-[0.14em] text-muted">{layer.source}</p>
        </div>
      </div>
    </li>
  );
}

/** The irregular contact line between two layers. */
function Contact() {
  return (
    <svg aria-hidden viewBox="0 0 1200 12" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-3 w-full -translate-y-1/2 text-navy/70" fill="none">
      <path d="M0 6C80 2 150 9 240 6S420 1 520 5 690 10 790 6 960 2 1060 7 1160 4 1200 6" stroke="currentColor" strokeWidth={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
