import type { MouseEvent } from "react";

/** Smoothly scroll to an in-page hash target (e.g. "#about"). Returns false if no target exists. */
export function scrollToHash(hash: string): boolean {
  if (!hash.startsWith("#")) return false;
  const id = hash.slice(1);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";

  if (id === "" || id === "top") {
    window.scrollTo({ top: 0, behavior });
    history.pushState(null, "", window.location.pathname + window.location.search);
    return true;
  }
  const el = document.getElementById(id);
  if (!el) return false;
  // scroll-padding-top on <html> offsets the fixed header.
  el.scrollIntoView({ behavior, block: "start" });
  history.pushState(null, "", hash);
  return true;
}

/** onClick handler for in-page anchor links. `before` runs first (e.g. close a menu). */
export function handleAnchorClick(href: string, before?: () => void) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    before?.();
    // Let any scroll lock (mobile menu) release before scrolling.
    document.body.style.overflow = "";
    requestAnimationFrame(() => scrollToHash(href));
  };
}
