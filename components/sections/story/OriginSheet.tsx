"use client";

import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { origin } from "@/lib/data/story";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
import { CONTOURS } from "./contours";
import { DrawPath, useDesktop, useMotionEnabled } from "./scroll";

// Crop of the contour drawing, and the benchmark (summit) inside it, as % of the sheet.
const VB = { x: 40, y: 60, w: 520, h: 440 };
const BM = { x: ((300 - VB.x) / VB.w) * 100, y: ((300 - VB.y) / VB.h) * 100 };

/**
 * S-02 Origin. The site plan of where RMines began, with its title block.
 * On desktop the sheet pins briefly: a section line A–A is drawn through the
 * benchmark, the plan folds flat into the ground surface and the soil below
 * fills in, which is where S-03 (the section through our principles) begins.
 * Elsewhere, and under reduced motion, it is a static plan.
 */
export function OriginSheet() {
  const ref = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const on = useMotionEnabled();
  const fold = useDesktop() && on;

  const { scrollYProgress: enter } = useScroll({ target: sheet, offset: ["start end", "center center"] });
  const { scrollYProgress: q } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const cut = useTransform(q, [0.1, 0.28], [0, 1]);
  const flatten = useTransform(q, [0.32, 0.6], [1, 0.03]);
  const planFade = useTransform(q, [0.32, 0.6], [1, 0.45]);
  const ground = useTransform(q, [0.52, 0.66], [0, 1]);
  const soil = useTransform(q, [0.6, 0.86], [0, 1]);
  const [section, setSection] = useState(false);
  useMotionValueEvent(q, "change", (v) => setSection(v > 0.5));
  const showSection = fold && section;

  return (
    <section ref={ref} id="about" aria-labelledby="origin-title" className="relative bg-offwhite lg:motion-safe:h-[200svh]">
      <div className="top-0 flex flex-col lg:min-h-svh lg:overflow-hidden lg:motion-safe:sticky lg:motion-safe:h-svh">
        <div className="container-x flex flex-1 flex-col pt-20 pb-16 sm:pt-24 lg:pt-[max(6.5rem,13svh)] lg:pb-[max(2rem,6svh)]">
          <SheetStrip id="about" />
          <div className="mt-10 flex flex-1 flex-col gap-12 lg:mt-0 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-8">
            <div className="lg:col-span-5">
              <SheetTitle id="origin-title" lines={origin.title} />
              <p className="mt-6 max-w-md leading-relaxed text-muted sm:text-lg">{origin.body}</p>
              <blockquote className="mt-6 max-w-md border-l-2 border-gold pl-4">
                <p className="annot text-gold-deep">Our mission</p>
                <p className="mt-2 font-display text-[1.05rem] leading-snug text-navy-deep">{origin.mission}</p>
              </blockquote>
              <a
                href="#leadership"
                className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep underline decoration-gold underline-offset-[5px]"
              >
                Meet our leadership
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>

            {/* The drawing sheet */}
            <div className="lg:col-span-7">
              <div
                ref={sheet}
                className="relative mx-auto aspect-[520/440] w-full border border-navy/30 bg-white/50 outline-1 outline-offset-[6px] outline-navy/15 lg:mr-0 lg:max-w-[calc(62svh*520/440)]"
              >
                <div aria-hidden className="absolute inset-0 overflow-hidden">
                  {/* Plan: folds about the benchmark line into the ground surface */}
                  <motion.div className="absolute inset-0" style={fold ? { scaleY: flatten, opacity: planFade, originY: BM.y / 100 } : undefined}>
                    <svg viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} className="size-full text-navy" fill="none" stroke="currentColor" preserveAspectRatio="xMidYMid slice">
                      {CONTOURS.map((d, i) => (
                        <DrawPath
                          key={i}
                          d={d}
                          progress={enter}
                          range={[0.05 + i * 0.035, 0.45 + i * 0.035]}
                          on={on}
                          // Every fifth ring is an index contour, drawn heavier, as on survey sheets.
                          className={i % 5 === 4 ? "stroke-navy/55 [stroke-width:1.4]" : "stroke-navy/30 [stroke-width:0.8]"}
                        />
                      ))}
                    </svg>
                  </motion.div>

                  {/* Section line A–A through the benchmark */}
                  <motion.div className="absolute inset-x-[5%] flex items-center justify-between" style={{ top: `${BM.y}%`, opacity: fold ? cut : 1 }}>
                    <motion.span
                      className="absolute inset-x-6 border-t border-dashed border-navy/60"
                      style={fold ? { scaleX: cut, originX: 0 } : undefined}
                    />
                    <SectionMark />
                    <SectionMark />
                  </motion.div>

                  {fold && (
                    <>
                      <motion.span className="absolute inset-x-0 h-px bg-navy" style={{ top: `${BM.y}%`, scaleX: ground }} />
                      <motion.div
                        className="hatch-stipple absolute inset-x-0 bottom-0 bg-gold-soft/30 text-navy/30"
                        style={{ top: `${BM.y}%`, scaleY: soil, originY: 0 }}
                      />
                    </>
                  )}

                  <p className="annot absolute top-3 left-3 text-muted">
                    {showSection ? "Section A–A" : "Plan"}
                    <span className="ml-3 font-normal tracking-[0.12em] text-subtle max-lg:hidden">{origin.planLabel}</span>
                  </p>
                  <NorthArrow />
                </div>

                {/* Benchmark: stays put while the plan folds, so it ends on the ground line */}
                <div className="absolute" style={{ left: `${BM.x}%`, top: `${BM.y}%` }}>
                  <Benchmark className="absolute size-4 -translate-1/2" />
                  <p className="absolute bottom-3 left-3 w-max bg-white/80 px-1.5 py-0.5">
                    <span className="block font-display text-sm font-semibold text-navy-deep sm:text-base">{origin.place}</span>
                    <span className="block text-[0.65rem] text-muted tabular-nums">{origin.coordinates}</span>
                  </p>
                </div>

                <TitleBlock className="hidden lg:absolute lg:right-0 lg:bottom-0 lg:block lg:w-70 lg:border-r-0 lg:border-b-0" />
              </div>
              <p className="annot mt-3 font-normal tracking-[0.12em] text-subtle lg:hidden">{origin.planLabel}</p>
              <TitleBlock className="mt-6 lg:hidden" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Survey benchmark: the mark for where RMines stands. Reused on the location plan (S-10). */
export function Benchmark({ className }: { className?: string }) {
  return (
    <svg viewBox="-10 -10 20 20" aria-hidden className={`overflow-visible text-green-deep ${className ?? ""}`}>
      <path d="M0-7 6.5 5H-6.5Z" fill="var(--color-offwhite)" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" />
      <circle r={1.6} fill="currentColor" />
    </svg>
  );
}

function TitleBlock({ className }: { className?: string }) {
  const { titleBlock } = origin;
  return (
    <div role="group" aria-label={titleBlock.heading} className={`border border-navy/35 bg-offwhite ${className}`}>
      <p className="annot border-b border-navy/35 px-3 py-1.5 text-muted">{titleBlock.heading}</p>
      <dl className="divide-y divide-navy/15">
        {titleBlock.rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[7.5rem_1fr] divide-x divide-navy/15">
            <dt className="px-3 py-1.5 text-[0.62rem] font-semibold tracking-widest text-muted uppercase">{r.label}</dt>
            <dd className="px-3 py-1.5 text-xs text-navy-deep">{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-navy/35 px-3 py-2 font-display text-sm font-semibold text-green-deep">{titleBlock.footer}</p>
    </div>
  );
}

function SectionMark() {
  return (
    <span className="relative grid size-6 place-items-center rounded-full border border-navy/60 bg-offwhite text-[0.62rem] font-bold text-navy-deep">
      A
    </span>
  );
}

function NorthArrow() {
  return (
    <svg viewBox="0 0 24 40" className="absolute top-3 right-3 h-9 w-auto text-navy/60" fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path d="M12 14 17 34 12 30 7 34Z" fill="currentColor" fillOpacity={0.15} strokeLinejoin="round" />
      <path d="M8 10V2l8 8V2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
