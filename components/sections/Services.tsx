"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { services } from "@/lib/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Desktop: an editorial index of services with a sticky, cross-fading visual.
 * Mobile: an accessible accordion with art-directed images.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const current = services[active];

  return (
    <section id="services" aria-labelledby="services-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Our Services"
            title={
              <>
                Talent solutions that move <span className="text-green">businesses forward.</span>
              </>
            }
          />
          <p className="max-w-sm text-muted lg:pb-2">
            Six focused capabilities — from a single specialist hire to a fully embedded recruitment function.
          </p>
        </div>

        {/* ---------- Desktop ---------- */}
        <div className="mt-16 hidden gap-12 lg:grid lg:grid-cols-12">
          <ol className="lg:col-span-7" role="list">
            {services.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.id} className="border-t border-navy/10 last:border-b">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    aria-controls="service-panel"
                    className="group grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-7 text-left"
                  >
                    <span
                      className={cn(
                        "text-sm font-medium tabular-nums transition-colors",
                        isActive ? "text-green" : "text-subtle",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span
                        className={cn(
                          "block font-display text-[1.75rem] leading-tight font-medium tracking-[-0.02em] transition-all duration-500 xl:text-[2rem]",
                          isActive ? "translate-x-2 text-navy-deep" : "text-navy/45 group-hover:text-navy/80",
                        )}
                      >
                        {s.title}
                      </span>
                      <span
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <span className="overflow-hidden">
                          <span className="block max-w-lg translate-x-2 pt-3 text-[0.98rem] leading-relaxed text-muted">
                            {s.description}
                          </span>
                        </span>
                      </span>
                    </span>
                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-full border transition-all duration-500",
                        isActive
                          ? "rotate-0 border-green bg-green text-white"
                          : "-rotate-45 border-navy/15 text-navy/50",
                      )}
                    >
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="lg:col-span-5">
            <div
              id="service-panel"
              aria-live="polite"
              className="sticky top-28 overflow-hidden rounded-[var(--radius-media)] bg-navy-deep shadow-lift"
            >
              <div className="relative aspect-[4/5]">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.id}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease }}
                  >
                    <Image src={current.image} alt={current.imageAlt} fill sizes="40vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.45, ease }}
                    >
                      <p className="font-display text-2xl font-medium text-white">{current.short}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {current.highlights.map((h) => (
                          <li
                            key={h}
                            className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur-sm"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                  <ButtonLink href="#contact" variant="light" className="mt-7">
                    Discuss this service
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Mobile / tablet ---------- */}
        <ol className="mt-12 lg:hidden" role="list">
          {services.map((s, i) => {
            const open = openMobile === i;
            return (
              <li key={s.id} className="border-t border-navy/10 last:border-b">
                <h3>
                  <button
                    type="button"
                    id={`svc-btn-${s.id}`}
                    aria-expanded={open}
                    aria-controls={`svc-panel-${s.id}`}
                    onClick={() => setOpenMobile(open ? null : i)}
                    className="flex w-full items-center gap-4 py-5 text-left"
                  >
                    <span className={cn("w-7 text-xs font-medium tabular-nums", open ? "text-green" : "text-subtle")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 font-display text-xl leading-tight font-medium tracking-[-0.01em] sm:text-2xl",
                        open ? "text-navy-deep" : "text-navy/70",
                      )}
                    >
                      {s.title}
                    </span>
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        open ? "rotate-45 border-green bg-green text-white" : "border-navy/15 text-navy",
                      )}
                    >
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`svc-panel-${s.id}`}
                      role="region"
                      aria-labelledby={`svc-btn-${s.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 sm:grid sm:grid-cols-2 sm:gap-6">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-mint">
                          <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 640px) 45vw, 92vw" className="object-cover" />
                        </div>
                        <div className="pt-5 sm:pt-0">
                          <p className="leading-relaxed text-muted">{s.description}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {s.highlights.map((h) => (
                              <li key={h} className="rounded-full bg-mint px-3 py-1.5 text-xs font-medium text-green-deep">
                                {h}
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#contact"
                            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep underline decoration-green decoration-2 underline-offset-4"
                          >
                            Enquire about this service <ArrowUpRight className="size-4" aria-hidden />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
