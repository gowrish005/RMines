"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: "en-IN" | "en-US";
  animateValue?: boolean;
  className?: string;
};

/**
 * Counts up once when scrolled into view. Server render shows the final
 * value so the figure is correct without JavaScript and for crawlers.
 */
export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  locale = "en-IN",
  animateValue = true,
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const format = (n: number) =>
    locale === "en-US" && !animateValue ? String(n) : Math.round(n).toLocaleString(locale);
  const [display, setDisplay] = useState(() => format(value));
  const started = useRef(false);

  useEffect(() => {
    if (!inView || !animateValue || reduce || started.current) return;
    started.current = true;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString(locale)),
    });
    return () => controls.stop();
  }, [inView, animateValue, reduce, value, locale]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">
        {prefix}
        {format(value)}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {display}
        <span className="text-green-bright">{suffix}</span>
      </span>
    </span>
  );
}
