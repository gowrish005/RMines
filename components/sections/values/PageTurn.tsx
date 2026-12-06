"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A manuscript leaf turning away to reveal the chapter beneath. The leaf is a
 * hinged chain of vertical strips, each showing its slice of the outgoing
 * page; the free edge leads and the spine follows, so the leaf bends as it
 * lifts instead of rotating flat. Next (dir 1) hinges on the left and turns
 * right-to-left; previous (dir -1) hinges on the right and turns left-to-right.
 * Shading is a gradient per strip between its two joints, so the curve reads
 * smooth rather than faceted. Transforms are written straight to the DOM.
 */
const N = 10;
const LAG = 0.34; // how far ahead of the spine the free edge travels
const FADE = 0.82; // the leaf has left the card by here; fade it out

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const easeTurn = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const rad = (deg: number) => (deg * Math.PI) / 180;

// Face shading by angle: the front catches a warm parchment light as it lifts,
// then darkens towards edge-on; the reverse is darkest edge-on, clear when flat.
const frontLight = (a: number) => 0.16 * Math.sin(rad(Math.min(a, 90) * 2));
const frontDark = (a: number) => 0.55 * (Math.min(a, 90) / 90) ** 2;
const backDark = (a: number) => 0.5 * ((180 - Math.max(a, 90)) / 90) ** 2;

const PARCHMENT = "239,228,204";

/** Back of the leaf: aged parchment with faint manuscript ruling. */
const leafBack = [
  "repeating-linear-gradient(to bottom, transparent 0 31px, rgba(138,106,44,.13) 31px 32px)",
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .1 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
  "#e6d6b3",
].join(",");

export function PageTurn({
  page,
  dir,
  height,
  duration,
  onDone,
}: {
  /** The outgoing chapter, rendered once per strip. */
  page: ReactNode;
  dir: 1 | -1;
  /** The outgoing page's height, so its layout is unchanged as it lifts. */
  height: number;
  duration: number;
  onDone: () => void;
}) {
  const strips = useRef<Array<HTMLDivElement | null>>([]);
  const fronts = useRef<Array<HTMLDivElement | null>>([]);
  const backs = useRef<Array<HTMLDivElement | null>>([]);
  const cast = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });

  useEffect(() => {
    const toEdge = dir === 1 ? "right" : "left";
    const toSpine = dir === 1 ? "left" : "right";
    const frame = (p: number) => {
      // Each strip's angle from flat: the free edge (u = 1) starts first.
      const A = Array.from({ length: N }, (_, i) => 180 * easeTurn(clamp01((p - LAG * (1 - i / (N - 1))) / (1 - LAG))));
      const joint = (k: number) => (k <= 0 ? A[0] : k >= N ? A[N - 1] : (A[k - 1] + A[k]) / 2);
      const fade = p > FADE ? 1 - (p - FADE) / (1 - FADE) : 1;
      let edge = 0;
      for (let i = 0; i < N; i++) {
        const rel = A[i] - (i ? A[i - 1] : 0);
        const s = strips.current[i];
        if (s) s.style.transform = `rotateY(${-dir * rel}deg)`;
        edge += Math.cos(rad(A[i])) / N;
        const a0 = joint(i);
        const a1 = joint(i + 1);
        const f = fronts.current[i];
        if (f) {
          f.style.background = `linear-gradient(to ${toEdge}, rgba(${PARCHMENT},${frontLight(a0)}), rgba(${PARCHMENT},${frontLight(a1)})), linear-gradient(to ${toEdge}, rgba(0,0,0,${frontDark(a0)}), rgba(0,0,0,${frontDark(a1)}))`;
          (f.parentElement as HTMLElement).style.opacity = String(fade);
        }
        const b = backs.current[i];
        if (b) {
          // The reverse is mirrored, so its spine side is on the other hand.
          b.style.background = `linear-gradient(to ${toSpine}, rgba(0,0,0,${backDark(a0)}), rgba(0,0,0,${backDark(a1)}))`;
          (b.parentElement as HTMLElement).style.opacity = String(fade);
        }
      }
      // Shadow the leaf casts on the chapter beneath, just past its edge.
      const c = cast.current;
      if (c) {
        const e = clamp01(edge) * 100;
        const k = 0.5 * Math.sin(Math.PI * p);
        c.style.background = `linear-gradient(to ${toEdge}, transparent ${e}%, rgba(0,0,0,${k}) ${e}%, transparent ${Math.min(100, e + 16)}%)`;
      }
    };
    frame(0);
    const controls = animate(0, 1, { duration, ease: "linear", onUpdate: frame, onComplete: () => done.current() });
    return () => controls.stop();
  }, [dir, duration]);

  const side = dir === 1 ? "left" : "right";

  const strip = (i: number): ReactNode => {
    // Which slice of the page this strip carries, counted from the left.
    const slice = dir === 1 ? i : N - 1 - i;
    return (
      <div
        ref={(el) => {
          strips.current[i] = el;
        }}
        className="absolute inset-y-0 [transform-style:preserve-3d]"
        style={{
          [side]: i === 0 ? 0 : "100%",
          width: i === 0 ? `${100 / N}%` : "100%",
          transformOrigin: `${side} center`,
        }}
      >
        {/* Front: the outgoing chapter */}
        <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden]">
          <div className="absolute inset-y-0" style={{ width: `${N * 100}%`, left: `${-slice * 100}%` }}>
            {page}
          </div>
          <div
            ref={(el) => {
              fronts.current[i] = el;
            }}
            className="absolute inset-0"
          />
          {i === N - 1 && <span className={cn("absolute inset-y-0 w-px bg-[#c2a06a]/80", dir === 1 ? "right-0" : "left-0")} />}
        </div>
        {/* Reverse: parchment, ruled like a manuscript leaf */}
        <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: leafBack }}>
          <span className="absolute inset-x-0 top-4 h-px bg-[#8a6a2c]/45" />
          <span className="absolute inset-x-0 bottom-4 h-px bg-[#8a6a2c]/45" />
          <div
            ref={(el) => {
              backs.current[i] = el;
            }}
            className="absolute inset-0"
          />
          {i === N - 1 && <span className={cn("absolute inset-y-0 w-px bg-[#8a6a2c]", dir === 1 ? "left-0" : "right-0")} />}
        </div>
        {i < N - 1 && strip(i + 1)}
      </div>
    );
  };

  return (
    <>
      <div ref={cast} aria-hidden className="pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        inert
        className="pointer-events-none absolute inset-x-0 top-0 min-h-full [transform-style:preserve-3d]"
        style={{ height }}
      >
        {strip(0)}
      </div>
    </>
  );
}
