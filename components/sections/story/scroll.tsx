"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";

const subscribe = () => () => {};

/**
 * False on the server, during hydration and under reduced motion, so the
 * server HTML always shows each chapter's finished state and scroll effects
 * only take over once the client can drive them.
 */
export function useMotionEnabled() {
  const client = useSyncExternalStore(subscribe, () => true, () => false);
  const reduce = useReducedMotion();
  return client && !reduce;
}

const lg = "(min-width: 1024px)";
const subscribeLg = (cb: () => void) => {
  const mq = window.matchMedia(lg);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** True at the lg breakpoint and up; false on the server so hydration matches. */
export function useDesktop() {
  return useSyncExternalStore(subscribeLg, () => window.matchMedia(lg).matches, () => false);
}

/** SVG stroke drawn as `progress` moves through `range`. */
export function DrawPath({
  d,
  progress,
  range,
  on,
  className,
}: {
  d: string;
  progress: MotionValue<number>;
  range: [number, number];
  on: boolean;
  className?: string;
}) {
  const length = useTransform(progress, range, [0, 1]);
  // Hide until drawing starts, or round caps leave a dot at the path start.
  const opacity = useTransform(length, (v) => (v > 0.01 ? 1 : 0));
  return <motion.path d={d} className={className} style={on ? { pathLength: length, opacity } : undefined} />;
}
