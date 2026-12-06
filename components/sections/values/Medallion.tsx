"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A yantra-like medallion: the square enclosure with four gates (bhūpura),
 * two circles, a ring of lotus petals and, at the centre, the traditional
 * emblem of the avatar. Every value shares the construction; only the emblem
 * changes, so ten medallions read as one set. Drawn in a 100-unit box.
 */

// Lotus petal between radii r1 and r2, centred on angle a (radians).
function petal(a: number, r1: number, r2: number, half: number) {
  const p = (ang: number, r: number) => `${(50 + r * Math.cos(ang)).toFixed(2)} ${(50 + r * Math.sin(ang)).toFixed(2)}`;
  const mid = (r1 + r2) / 2 + 2;
  return `M${p(a - half, r1)}Q${p(a - half * 0.9, mid)} ${p(a, r2)}Q${p(a + half * 0.9, mid)} ${p(a + half, r1)}`;
}
const ring = (n: number, r1: number, r2: number) =>
  Array.from({ length: n }, (_, i) => petal((i / n) * Math.PI * 2 - Math.PI / 2, r1, r2, Math.PI / n - 0.02)).join("");

const LOTUS = ring(8, 27, 39);
const OUTER_LOTUS = ring(16, 41, 47);
const BHUPURA = "M8 8H42V4H58V8H92V42H96V58H92V92H58V96H42V92H8V58H4V42H8Z";

/** Emblems, centred inside the inner circle (r ≈ 26 around 50,50). */
export const emblems: Record<string, string[]> = {
  // The fish
  matsya: ["M33 50C40 41 53 40 61 50C53 60 40 59 33 50Z", "M61 50L69 43L67 50L69 57Z", "M46 45Q49 41 53 44", "M38.5 48.5h.1"],
  // The tortoise, seen from above: domed shell, plates, head and feet
  kurma: [
    "M50 38C59 38 65 44 65 51C65 58 58 62 50 62C42 62 35 58 35 51C35 44 41 38 50 38Z",
    "M50 45L55 48V54L50 57L45 54V48Z",
    "M50 45V38M55 48L63 44M55 54L62 59M50 57V62M45 54L38 59M45 48L37 44",
    "M50 38V34M47.5 32a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
    "M38 42l-4-4M62 42l4-4M38 59l-4 4M62 59l4 4",
  ],
  // The earth, raised on the tusk
  varaha: [
    "M40.5 41a9.5 9.5 0 1 0 19 0a9.5 9.5 0 1 0-19 0",
    "M42.5 44C45 40 48 42 50 39.5S55.5 38 57.5 41",
    "M44 47.5C46.5 45.5 49.5 47 52 45.5S56 45 57 46",
    "M33 55C39 67 59 67 67 52C59 61 43 61 37 54Z",
  ],
  // The pillar from which Narasimha emerged: column split open
  narasimha: [
    "M39 32H61M41 35.5H59",
    "M43.5 35.5V64.5M56.5 35.5V64.5",
    "M41 64.5H59M39 68H61",
    "M50 35.5L47.5 43L52.5 50L47.5 57L50 64.5",
    "M38 50H33M62 50H67M39 43L35 40M61 43L65 40M39 57L35 60M61 57L65 60",
  ],
  // The three strides, each wider than the last
  vamana: ["M31 64H69", "M33 64Q37 58 41 64", "M41 64Q47 52 53 64", "M53 64Q60 38 67 64", "M33 64h.1"],
  // The axe (paraśu)
  parashurama: ["M40 67L58 35", "M53 36C57 28 67 30 69 38C64 35.5 60 39 58.5 44Z", "M45 58l3 1.7"],
  // The bow, drawn, with arrow
  rama: ["M45 31C61 39 61 61 45 69", "M45 31V69", "M34 50H67", "M67 50l-5-3M67 50l-5 3", "M34 50l-3-3M34 50l-3 3"],
  // The flute, with a peacock feather's eye
  krishna: [
    "M31 60L67 42M32.5 63L68.5 45",
    "M42 57.2h.1M47 54.7h.1M52 52.2h.1M57 49.7h.1",
    "M41 34c4 0 6 4 6 8s-3 7-6 7-6-3-6-7 2-8 6-8Z",
    "M41 38.5c2 0 3 2 3 3.5s-1.3 3-3 3-3-1.5-3-3 1-3.5 3-3.5Z",
    "M41 49c1 4 3 7 6 9",
  ],
  // The Bodhi leaf, with its long tip
  buddha: [
    "M50 63C41 56 35 49 36 42C37 35 45 33 50 38C55 33 63 35 64 42C65 49 59 56 50 63Z",
    "M50 63V70",
    "M50 38V63",
    "M50 45L43 41M50 45L57 41M50 52L41 48M50 52L59 48M50 58L45 55M50 58L55 55",
  ],
  // The sword
  kalki: ["M50 30L53.5 35V58H46.5V35Z", "M50 35V56", "M41 58H59", "M50 58V66", "M48 68a2 2 0 1 0 4 0a2 2 0 1 0-4 0"],
};

export function Medallion({
  id,
  selected = false,
  detailed = false,
  still = false,
  spinDelay = 0,
  className,
}: {
  id: string;
  selected?: boolean;
  detailed?: boolean;
  /** Draw the emblem complete, without the reveal (copies on a turning page). */
  still?: boolean;
  /** Seconds the outer lotus has already turned, so a copy stays in phase. */
  spinDelay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const paths = emblems[id] ?? [];
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("overflow-visible", className)} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={BHUPURA} stroke="currentColor" strokeOpacity={detailed ? 0.55 : 0.6} strokeWidth={detailed ? 0.5 : 0.9} />
      {detailed && <path d="M12 12H88V88H12Z" stroke="currentColor" strokeOpacity={0.3} strokeWidth={0.4} />}
      <circle cx={50} cy={50} r={40} stroke="currentColor" strokeWidth={detailed ? 0.5 : 0.9} />
      {detailed && (
        <g
          data-spin
          className="origin-center [transform-box:fill-box] motion-safe:animate-[spin_120s_linear_infinite]"
          style={{ animationDelay: spinDelay ? `-${spinDelay}s` : undefined, animationPlayState: still ? "paused" : undefined }}
        >
          <path d={OUTER_LOTUS} stroke="currentColor" strokeOpacity={0.5} strokeWidth={0.4} />
        </g>
      )}
      <path d={LOTUS} stroke="currentColor" strokeWidth={detailed ? 0.6 : 0.9} fill="currentColor" fillOpacity={selected ? 0.12 : 0} />
      <circle cx={50} cy={50} r={26.5} stroke="currentColor" strokeWidth={detailed ? 0.6 : 0.9} />
      <g stroke="currentColor" strokeWidth={detailed ? 1.1 : 1.6}>
        {paths.map((d, i) =>
          detailed && !reduce && !still ? (
            <motion.path
              key={`${id}-${i}`}
              d={d}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            />
          ) : (
            <path key={i} d={d} />
          ),
        )}
      </g>
    </svg>
  );
}
