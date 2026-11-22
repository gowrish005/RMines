"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { coreValues, valuesIntro } from "@/lib/data/values";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function CoreValues() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = coreValues[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (active + keys[e.key] + coreValues.length) % coreValues.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = coreValues.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <section id="values" aria-labelledby="values-title" className="section-y relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-20%] bottom-[-40%] size-[46rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] bottom-[-25%] size-[30rem] rounded-full border border-gold/10"
      />

      <div className="container-x relative">
        <SectionHeading
          id="values-title"
          tone="dark"
          eyebrow="Core Values"
          title={
            <>
              Guided by principles. <span className="text-gold">Driven by purpose.</span>
            </>
          }
          intro={valuesIntro}
        />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Tab list */}
          <Reveal className="lg:col-span-6">
            <div
              role="tablist"
              aria-label="RMines core values"
              aria-orientation="vertical"
              className="grid grid-cols-2 gap-2 sm:grid-cols-2"
            >
              {coreValues.map((v, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={v.id}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    role="tab"
                    id={`value-tab-${v.id}`}
                    aria-selected={isActive}
                    aria-controls="value-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onKeyDown={onKeyDown}
                    className={cn(
                      "group relative flex min-h-[4.25rem] items-center gap-3 overflow-hidden rounded-xl border px-3 py-3 text-left transition-colors duration-300 sm:px-4",
                      isActive
                        ? "border-gold/60 bg-white/[0.07]"
                        : "border-white/10 hover:border-white/25 hover:bg-white/[0.03]",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[0.7rem] font-medium tabular-nums transition-colors",
                        isActive ? "text-gold" : "text-white/40",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[0.92rem] leading-tight font-medium text-white sm:text-base">
                        {v.value}
                      </span>
                      <span className="block text-[0.72rem] tracking-wide text-white/50">{v.avatar}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail panel */}
          <div className="lg:col-span-6">
            <div
              id="value-panel"
              role="tabpanel"
              aria-labelledby={`value-tab-${current.id}`}
              className="relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[var(--radius-media)] bg-navy-deep p-8 sm:min-h-[22rem] sm:p-10 lg:h-full"
            >
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-gold/0 via-gold/70 to-gold/0" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease }}
                  className="flex h-full flex-col justify-between gap-10"
                >
                  <div className="flex items-start justify-between gap-6">
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{current.avatar}</p>
                    <p className="font-display text-sm text-white/40 tabular-nums">
                      {String(active + 1).padStart(2, "0")} / {coreValues.length}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-4xl leading-[1.05] font-medium tracking-[-0.03em] sm:text-5xl">
                      {current.value}
                    </h3>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-white/75 sm:text-xl">
                      {current.statement}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <p className="mt-10 text-sm text-white/45">
          People First · Growth Mindset · Trusted Partnerships · Positive Impact
        </p>
      </div>
    </section>
  );
}
