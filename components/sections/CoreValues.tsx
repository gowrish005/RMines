"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { coreValues, valuesIntro } from "@/lib/data/values";
import { dashavatara, dashavataraTitle, devanagariDigits } from "@/lib/data/dashavatara";
import { foundations, intros } from "@/lib/data/story";
import { SheetStrip } from "@/components/ui/SheetStrip";
import { Medallion } from "./values/Medallion";
import { PageTurn } from "./values/PageTurn";
import { tiro } from "./values/fonts";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");
const n = coreValues.length;

type Dir = 1 | -1;
/** A leaf in mid-turn: the chapter it carries and how it was measured. */
type Turn = { id: number; from: number; dir: Dir; height: number; spin: number; quick: boolean };
type View = { shown: number; turn: Turn | null };

export function CoreValues() {
  // `active` is the chosen avatar (tabs, progress: immediate). `view.shown` is
  // the chapter lying open, which follows once the leaf above it has turned.
  const [active, setActive] = useState(0);
  const [view, setView] = useState<View>({ shown: 0, turn: null });
  const target = useRef<{ index: number; dir: Dir }>({ index: 0, dir: 1 });
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const page = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const current = coreValues[active];

  // Turn to the target. While a leaf is moving, input only moves the target;
  // when it lands (`landing`), one quicker turn goes straight to wherever the
  // visitor has got to, so rapid clicks never stack or tear.
  const turnTo = (landing: boolean) => {
    const height = page.current?.offsetHeight ?? 0;
    // Where the open page's lotus ring has turned to, so the leaf's copy matches it
    const ring = page.current?.querySelector("[data-spin]")?.getAnimations()[0];
    const spin = Number(ring?.currentTime ?? 0) / 1000;
    setView((v) => {
      if (v.turn && !landing) return v;
      const { index, dir } = target.current;
      if (index === v.shown) return v.turn ? { ...v, turn: null } : v;
      if (reduce) return { shown: index, turn: null };
      // A follow-on turn reads its direction from the page actually open
      const d: Dir = landing ? (index > v.shown ? 1 : -1) : dir;
      return { shown: index, turn: { id: (v.turn?.id ?? 0) + 1, from: v.shown, dir: d, height, spin, quick: landing } };
    });
  };

  // `next` may run past either end (Next from Kalki is 10): that sets the
  // direction of the turn before it wraps.
  const go = (next: number, focus = false) => {
    const i = (next + n) % n;
    if (focus) tabs.current[i]?.focus();
    if (i === active) return;
    target.current = { index: i, dir: next > active ? 1 : -1 };
    setActive(i);
    turnTo(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (e.key in keys) next = active + keys[e.key];
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next !== null) {
      e.preventDefault();
      go(next, true);
    }
  };

  return (
    <section id="values" aria-labelledby="values-title" className="relative overflow-x-clip bg-[#2a0f13] text-[#efe4cc]">
      <Frieze className="absolute inset-x-0 top-0" />

      <div className="section-y container-x relative">
        <SheetStrip id="values" dark />

        {/* Heading */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <p className="flex items-baseline gap-3 text-[#c2a06a]">
              <span lang="sa" className={cn(tiro.className, "text-2xl")}>
                {dashavataraTitle.deva}
              </span>
              <span className="annot">
                <span lang="sa-Latn">{dashavataraTitle.iast}</span> · {dashavataraTitle.gloss}
              </span>
            </p>
            <h2 id="values-title" className={cn(tiro.className, "mt-4 text-[clamp(2.3rem,1.5rem+3vw,4.25rem)] leading-[1.05] tracking-[-0.01em]")}>
              {intros.values.title[0]} <em className="text-[#c2a06a]">{intros.values.title[1]}</em>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="leading-relaxed text-[#efe4cc]/75 sm:text-lg">{valuesIntro}</p>
            {foundations.gloss.publish && <p className="mt-3 text-sm text-[#efe4cc]/55">{foundations.gloss.text}</p>}
          </div>
        </div>
        {foundations.vision.publish && (
          <blockquote className="mt-8 max-w-2xl border-l border-[#c2a06a]/60 pl-5 text-[#efe4cc]/80">{foundations.vision.text}</blockquote>
        )}

        {/* The ten medallions */}
        <div className="mt-14 lg:mt-16">
          <Frieze />
          <div
            role="tablist"
            aria-label="RMines core values: the ten avatars"
            aria-orientation="horizontal"
            className="grid grid-cols-5 gap-x-2 gap-y-8 py-8 sm:gap-x-4 lg:grid-cols-10 lg:py-10"
          >
            {coreValues.map((v, i) => {
              const selected = i === active;
              return (
                <button
                  key={v.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  id={`value-tab-${v.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="value-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => go(i)}
                  onKeyDown={onKeyDown}
                  className="group flex flex-col items-center rounded-[2px] text-center"
                >
                  <span className={cn("annot tabular-nums transition-colors", selected ? "text-[#c2a06a]" : "text-[#efe4cc]/40")}>{pad(i + 1)}</span>
                  <span
                    className={cn(
                      "mt-3 w-full max-w-22 transition-[color,transform] duration-500",
                      selected ? "scale-105 text-[#c2a06a]" : "text-[#efe4cc]/35 group-hover:text-[#efe4cc]/70",
                    )}
                  >
                    <Medallion id={v.id} selected={selected} className="w-full" />
                  </span>
                  <span
                    className={cn(
                      "mt-4 w-full text-[0.68rem] leading-snug font-medium hyphens-auto transition-colors sm:text-sm",
                      selected ? "text-[#efe4cc]" : "text-[#efe4cc]/65",
                    )}
                  >
                    {v.value}
                  </span>
                  <span className={cn("mt-1 text-[0.62rem] transition-colors sm:text-[0.7rem]", selected ? "text-[#c2a06a]" : "text-[#efe4cc]/40")}>
                    {v.avatar}
                  </span>
                </button>
              );
            })}
          </div>
          <Frieze />
        </div>

        {/* Journey progress — a manuscript chapter marker */}
        <div aria-hidden className="relative mt-6 h-px bg-[#c2a06a]/15">
          <motion.div
            className="absolute inset-y-0 left-0 bg-[#c2a06a]/55"
            animate={{ width: `${((active + 1) / n) * 100}%` }}
            transition={{ duration: 0.6, ease }}
          />
          {/* Diamond marker at current position */}
          <motion.div
            className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#c2a06a]"
            animate={{ left: `${((active + 1) / n) * 100}%` }}
            transition={{ duration: 0.6, ease }}
          />
        </div>

        {/* The selected value, as a chapter: the open page, and above it the leaf being turned */}
        <div
          id="value-panel"
          role="tabpanel"
          aria-labelledby={`value-tab-${current.id}`}
          className="relative mt-8 perspective-[3200px] lg:mt-10"
        >
          <motion.div
            key={view.shown}
            ref={page}
            initial={reduce ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease }}
          >
            <Chapter index={view.shown} onStep={(d) => go(active + d)} />
          </motion.div>
          {view.turn && (
            <PageTurn
              key={`${view.turn.from}>${view.shown}#${view.turn.id}`}
              dir={view.turn.dir}
              height={view.turn.height}
              duration={view.turn.quick ? 0.75 : 1.15}
              onDone={() => turnTo(true)}
              page={<Chapter index={view.turn.from} still spin={view.turn.spin} className="h-full" />}
            />
          )}
        </div>

        <p className="mt-12 text-sm text-[#efe4cc]/45">{foundations.footnote}</p>
      </div>
    </section>
  );
}

/**
 * One chapter, as a page. Rendered once for the open page and once per strip
 * on a turning leaf (`still`: no emblem reveal, lotus held at `spin` seconds).
 * `content-start` keeps the layout fixed if a leaf is stretched taller.
 */
function Chapter({
  index,
  onStep,
  still = false,
  spin = 0,
  className,
}: {
  index: number;
  /** Previous/next, counted from the chosen avatar so repeated clicks each advance. */
  onStep?: (d: Dir) => void;
  still?: boolean;
  spin?: number;
  className?: string;
}) {
  const value = coreValues[index];
  const avatar = dashavatara[value.id];
  return (
    <article
      className={cn(
        "grid content-start items-center gap-10 border border-[#c2a06a]/25 bg-[#33141a] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-52 text-[#c2a06a] sm:max-w-[16rem] lg:col-span-5 lg:max-w-88">
        <Medallion id={value.id} selected detailed still={still} spinDelay={spin} className="w-full" />
      </div>

      <div className="lg:col-span-7">
        <p className="flex items-center gap-4 text-[#c2a06a]">
          <span lang="sa" className={cn(tiro.className, "text-3xl leading-none")}>
            {devanagariDigits[index]}
          </span>
          <span className="h-px flex-1 bg-[#c2a06a]/35" aria-hidden />
          <span className="annot tabular-nums">
            Avatar {pad(index + 1)} / {n}
          </span>
        </p>

        <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span lang="sa" className={cn(tiro.className, "text-4xl text-[#c2a06a] sm:text-5xl")}>
            {avatar.deva}
          </span>
          <span lang="sa-Latn" className={cn(tiro.className, "text-xl text-[#efe4cc]/70 italic")}>
            {avatar.iast}
          </span>
        </p>

        <h3 className={cn(tiro.className, "mt-6 text-[clamp(2.6rem,1.8rem+3vw,4.5rem)] leading-[1.02]")}>{value.value}</h3>
        <p className="mt-3 text-lg leading-relaxed text-[#efe4cc]/80 sm:text-xl">{value.statement}</p>

        <div className="mt-8 border-t border-[#c2a06a]/20 pt-6">
          <p className="annot mb-3 text-[#c2a06a]">Philosophy</p>
          <p className="leading-relaxed text-[#efe4cc]/75">{avatar.philosophy}</p>
        </div>

        <div className="mt-6">
          <p className="annot mb-3 text-[#c2a06a]">In practice</p>
          <p className="leading-relaxed text-[#efe4cc]/75">{avatar.practice}</p>
        </div>

        <p className={cn(tiro.className, "mt-6 text-xl italic text-[#c2a06a] sm:text-2xl")}>&ldquo;{avatar.takeaway}&rdquo;</p>

        {/* Kalki: the journey is complete */}
        {index === n - 1 && (
          <div className="mt-8 border border-[#c2a06a]/20 p-5">
            <p className="annot mb-4 text-[#c2a06a]">The ten principles · complete</p>
            <ol className="grid grid-cols-2 gap-x-6 gap-y-1">
              {coreValues.map((v, i) => (
                <li key={v.id} className="flex items-baseline gap-2 text-sm">
                  <span className="annot tabular-nums text-[#c2a06a]/60">{pad(i + 1)}</span>
                  <span className="text-[#efe4cc]/70">{v.value}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-8 border-t border-[#c2a06a]/25 pt-4">
          <p className="text-sm text-[#efe4cc]/60">
            <span className="annot mr-3 text-[#b4623f]">Emblem</span>
            {avatar.emblem}
          </p>
          <div className="mt-6 flex items-center justify-between gap-4">
            <StepButton dir={-1} label={coreValues[(index - 1 + n) % n].avatar} onClick={() => onStep?.(-1)} />
            <StepButton dir={1} label={coreValues[(index + 1) % n].avatar} onClick={() => onStep?.(1)} />
          </div>
        </div>
      </div>
    </article>
  );
}

function StepButton({ dir, label, onClick }: { dir: 1 | -1; label: string; onClick: () => void }) {
  const Icon = dir === 1 ? ArrowRight : ArrowLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2 rounded-[2px] border border-[#c2a06a]/30 px-3.5 py-2 text-sm text-[#efe4cc]/80 transition-colors hover:border-[#c2a06a] hover:text-[#efe4cc]",
        dir === 1 && "flex-row-reverse",
      )}
    >
      <Icon className={cn("size-4 transition-transform", dir === 1 ? "group-hover:translate-x-0.5" : "group-hover:-translate-x-0.5")} aria-hidden />
      <span>
        <span className="sr-only">{dir === 1 ? "Next" : "Previous"} avatar: </span>
        {label}
      </span>
    </button>
  );
}

/** A temple frieze: a carved band of lozenges between two rules. */
function Frieze({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={cn("block h-3.5 w-full text-[#c2a06a]/45", className)}>
      <defs>
        <pattern id="values-frieze" width="22" height="14" patternUnits="userSpaceOnUse">
          <path d="M11 2.5L16 7L11 11.5L6 7Z" fill="none" stroke="currentColor" strokeWidth={0.8} />
          <circle cx={0} cy={7} r={1} fill="currentColor" />
          <circle cx={22} cy={7} r={1} fill="currentColor" />
        </pattern>
      </defs>
      <path d="M0 .5H10000M0 13.5H10000" stroke="currentColor" strokeWidth={1} />
      <rect width="100%" height="14" fill="url(#values-frieze)" />
    </svg>
  );
}
