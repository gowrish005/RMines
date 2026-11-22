"use client";

import { motion } from "motion/react";
import { presence } from "@/lib/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// Must match the bounds used to generate /images/brand/world-dots.svg
const BOUNDS = { west: -25, east: 165, north: 72, south: -40 };
const VB = { w: 1000, h: 589 };

function project(lon: number, lat: number) {
  return {
    x: ((lon - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * VB.w,
    y: ((BOUNDS.north - lat) / (BOUNDS.north - BOUNDS.south)) * VB.h,
  };
}

export function GlobalPresence() {
  const hq = presence.find((p) => p.isHq)!;
  const hqPt = project(hq.lon, hq.lat);

  return (
    <section id="presence" aria-labelledby="presence-title" className="section-y relative overflow-hidden bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading
            id="presence-title"
            eyebrow="Global Presence"
            size="md"
            title={
              <>
                Local understanding. <span className="text-green">Global reach.</span>
              </>
            }
            intro="Headquartered in Bangalore, with hiring reach across India and business presence in the Gulf and Japan."
          />
          <ul className="mt-10 border-t border-line">
            {presence.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 0.06} className="flex items-start gap-4 border-b border-line py-4">
                <span
                  className={cn(
                    "mt-1.5 size-2.5 shrink-0 rounded-full",
                    p.isHq ? "bg-green ring-4 ring-green/15" : "bg-navy",
                  )}
                />
                <div>
                  <p className="font-display text-lg font-medium text-navy-deep">
                    {p.name}
                    {p.isHq && (
                      <span className="ml-2 rounded-full bg-mint px-2 py-0.5 align-middle text-[0.65rem] font-semibold tracking-[0.12em] text-green-deep uppercase">
                        HQ
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-muted">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="lg:col-span-8" delay={0.1}>
          <div className="relative overflow-hidden rounded-[var(--radius-media)] bg-offwhite p-3 sm:p-6">
            <div className="relative aspect-[1000/589] w-full">
              {/* Dot-matrix landmass rendered via CSS mask so it inherits brand colour */}
              <div
                aria-hidden
                className="absolute inset-0 bg-navy/20"
                style={{
                  maskImage: "url(/images/brand/world-dots.svg)",
                  WebkitMaskImage: "url(/images/brand/world-dots.svg)",
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                }}
              />
              <svg
                viewBox={`0 0 ${VB.w} ${VB.h}`}
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label="Map showing RMines' headquarters in Bangalore, India, with business presence in Dubai, Kuwait and Japan"
              >
                {presence
                  .filter((p) => !p.isHq)
                  .map((p, i) => {
                    const pt = project(p.lon, p.lat);
                    const mx = (hqPt.x + pt.x) / 2;
                    const lift = Math.max(70, Math.abs(pt.x - hqPt.x) * 0.35);
                    const my = Math.min(hqPt.y, pt.y) - lift;
                    return (
                      <motion.path
                        key={p.id}
                        d={`M ${hqPt.x} ${hqPt.y} Q ${mx} ${my} ${pt.x} ${pt.y}`}
                        fill="none"
                        stroke="var(--color-green)"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 0.85 }}
                        viewport={{ once: true, margin: "-15%" }}
                        transition={{ duration: 1.6, delay: 0.3 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
                      />
                    );
                  })}

                {presence.map((p, i) => {
                  const pt = project(p.lon, p.lat);
                  const labelLeft = p.id === "kuwait";
                  return (
                    <g key={p.id}>
                      {p.isHq && (
                        <circle cx={pt.x} cy={pt.y} r={9} fill="var(--color-green)" opacity={0.25}>
                          <animate attributeName="r" values="9;22;9" dur="3s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.35;0;0.35" dur="3s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <motion.circle
                        cx={pt.x}
                        cy={pt.y}
                        r={p.isHq ? 8 : 6.5}
                        fill={p.isHq ? "var(--color-green)" : "var(--color-navy)"}
                        stroke="white"
                        strokeWidth={2.5}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.15 }}
                        style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                      />
                      <text
                        x={labelLeft ? pt.x - 14 : pt.x + 14}
                        y={pt.y + (p.id === "dubai" ? 26 : p.isHq ? 12 : 8)}
                        textAnchor={labelLeft ? "end" : "start"}
                        className={cn(
                          "fill-navy-deep font-display",
                          p.isHq ? "text-[38px] sm:text-[22px]" : "text-[30px] sm:text-[17px]",
                        )}
                        fontWeight={p.isHq ? 700 : 600}
                      >
                        {p.markerLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
          <p className="mt-4 text-xs text-subtle">
            Map shows the markets where RMines has business presence.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
