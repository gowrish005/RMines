"use client";

import { motion } from "motion/react";
import { presence } from "@/lib/data/company";
import { intros } from "@/lib/data/story";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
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

/**
 * S-10 Presence, as a location plan. The headquarters carries the same
 * benchmark as the S-02 site plan; the markets with business presence are
 * joined to it by survey lines. No offices are claimed.
 */
export function GlobalPresence() {
  const hq = presence.find((p) => p.isHq)!;
  const hqPt = project(hq.lon, hq.lat);

  return (
    <section id="presence" aria-labelledby="presence-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <SheetStrip id="presence" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-4">
            <SheetTitle id="presence-title" lines={intros.presence.title} />
            <p className="mt-6 leading-relaxed text-muted sm:text-lg">{intros.presence.body}</p>
            <ul className="mt-10 border-t border-navy/25">
              {presence.map((p) => (
                <li key={p.id} className="flex items-start gap-4 border-b border-navy/15 py-4">
                  <span aria-hidden className={cn("mt-2 size-2.5 shrink-0", p.isHq ? "rotate-45 bg-green-deep" : "rounded-full bg-navy")} />
                  <div>
                    <p className="font-display text-lg font-medium text-navy-deep">
                      {p.name}
                      {p.isHq && <span className="annot ml-3 align-middle text-green-deep">HQ</span>}
                    </p>
                    <p className="text-sm text-muted">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <figure className="lg:col-span-8">
            <div className="relative border border-navy/25 bg-white/50 p-3 outline-1 outline-offset-[6px] outline-navy/15 sm:p-6">
              <p aria-hidden className="annot absolute top-3 left-3 text-muted">Location plan</p>
              <div className="relative aspect-[1000/589] w-full">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-navy/25"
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
                          stroke="var(--color-green-deep)"
                          strokeWidth={1.6}
                          strokeDasharray="6 6"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 0.9 }}
                          viewport={{ once: true, margin: "-15%" }}
                          transition={{ duration: 1, delay: 0.2 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                        />
                      );
                    })}

                  {presence.map((p) => {
                    const pt = project(p.lon, p.lat);
                    const labelLeft = p.id === "kuwait";
                    return (
                      <g key={p.id}>
                        {p.isHq ? (
                          <g transform={`translate(${pt.x} ${pt.y}) scale(1.6)`}>
                            <path d="M0-7 6.5 5H-6.5Z" fill="var(--color-offwhite)" stroke="var(--color-green-deep)" strokeWidth={1.6} strokeLinejoin="round" />
                            <circle r={1.6} fill="var(--color-green-deep)" />
                          </g>
                        ) : (
                          <circle cx={pt.x} cy={pt.y} r={6} fill="var(--color-navy)" stroke="white" strokeWidth={2.5} />
                        )}
                        <text
                          x={labelLeft ? pt.x - 14 : pt.x + 16}
                          y={pt.y + (p.id === "dubai" ? 26 : p.isHq ? 12 : 8)}
                          textAnchor={labelLeft ? "end" : "start"}
                          className={cn("fill-navy-deep font-display", p.isHq ? "text-[38px] sm:text-[22px]" : "text-[30px] sm:text-[17px]")}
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
            <figcaption className="mt-4 text-xs text-subtle">{intros.presence.note}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
