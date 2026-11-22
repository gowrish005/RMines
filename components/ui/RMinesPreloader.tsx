"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

/** Shortest time the loader stays up once shown, so it never just flashes. */
const MIN_MS = 1400;
/** Hard ceiling: never hold the visitor longer than this, ready or not. */
const MAX_MS = 4500;
const EXIT_S = 0.8;
const SESSION_KEY = "rmines:preloader-seen";

/**
 * Inline script (rendered in <body> by the root layout, before any content).
 * Marks the document so the loader is visible from the very first paint on a
 * visitor's first load, and never on reduced-motion or repeat visits.
 */
export const preloaderGateScript = `try{var d=document.documentElement;if(!sessionStorage.getItem("${SESSION_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-preload","active")}}catch(e){}`;

const ease = [0.16, 1, 0.3, 1] as const;

function pageReady(): Promise<void> {
  const loaded =
    document.readyState === "complete"
      ? Promise.resolve()
      : new Promise<void>((res) => window.addEventListener("load", () => res(), { once: true }));
  const fonts = document.fonts?.ready ?? Promise.resolve();
  return Promise.all([loaded, fonts]).then(() => undefined);
}

export function RMinesPreloader() {
  const [phase, setPhase] = useState<"loading" | "ready" | "exiting" | "gone">("loading");

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-preload")) {
      // Repeat visit, reduced motion, or script blocked: nothing to show.
      queueMicrotask(() => setPhase("gone"));
      return;
    }

    let cancelled = false;
    const start = performance.now();
    const ready = pageReady();
    const timeout = new Promise<void>((res) => setTimeout(res, MAX_MS));

    Promise.race([ready, timeout]).then(() => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      setTimeout(() => {
        if (cancelled) return;
        setPhase("ready"); // bar completes
        setTimeout(() => {
          if (cancelled) return;
          root.setAttribute("data-preload", "exit"); // un-pauses hero entrance
          setPhase("exiting");
        }, 380);
      }, wait);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (phase !== "gone") return;
    const root = document.documentElement;
    root.removeAttribute("data-preload");
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage unavailable: loader simply shows again next load */
    }
  }, [phase]);

  if (phase === "gone") return null;

  const exiting = phase === "exiting";

  return (
    <motion.div
      className="rm-preloader fixed inset-0 z-[200] flex-col items-center justify-center bg-offwhite"
      role="status"
      aria-live="polite"
      aria-label="Loading RMines"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: EXIT_S, ease: "easeInOut" }}
      onAnimationComplete={() => exiting && setPhase("gone")}
    >
      {/* soft brand light */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-[38rem] max-w-[140vw] -translate-x-1/2 -translate-y-[58%] rounded-full bg-[radial-gradient(circle,rgb(21_148_71/0.1),transparent_65%)]"
      />

      <motion.div
        className="relative flex flex-col items-center px-6 text-center"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: exiting ? 1.04 : 1 }}
        transition={{ duration: exiting ? EXIT_S : 0.9, ease }}
      >
        {/* Ring inspired by the logo's magnifier mark */}
        <div className="relative grid size-[13.5rem] place-items-center sm:size-[16rem]">
          <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 size-full -rotate-90">
            <circle cx="100" cy="100" r="92" fill="none" stroke="var(--color-navy)" strokeOpacity="0.08" strokeWidth="1.5" />
            <motion.circle
              cx="100"
              cy="100"
              r="92"
              fill="none"
              stroke="var(--color-green)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 0.82 }}
              transition={{ duration: 1.5, delay: 0.25, ease }}
            />
          </svg>
          {/* slow orbiting gold node */}
          <motion.div
            aria-hidden
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 9, ease: "linear", repeat: Infinity }}
          >
            <span className="absolute top-[4%] left-1/2 size-2 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_0_4px_rgb(201_164_92/0.18)]" />
          </motion.div>

          <Image
            src="/images/brand/rmines-logo.png"
            alt="RMines"
            width={684}
            height={284}
            preload
            sizes="160px"
            className="h-auto w-[9rem] sm:w-[10.5rem]"
          />
        </div>

        <motion.p
          className="mt-9 font-display text-[0.72rem] font-semibold tracking-[0.32em] text-navy-deep uppercase sm:text-xs"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease }}
        >
          Delivering Rich Resources
        </motion.p>
        <motion.p
          className="mt-2 text-sm text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          Connecting People. Powering Progress.
        </motion.p>

        {/* Indeterminate-honest progress: eases toward, but never claims, a figure; completes on real readiness */}
        <div className="mt-9 h-[2px] w-44 overflow-hidden rounded-full bg-navy/10 sm:w-56">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-green to-green-bright"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: phase === "loading" ? 0.82 : 1 }}
            transition={phase === "loading" ? { duration: MAX_MS / 1000, ease: [0.1, 0.7, 0.3, 1] } : { duration: 0.35, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
