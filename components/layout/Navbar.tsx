"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { primaryCta, quickNav, sheets, type SheetId } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";
import { handleAnchorClick } from "@/lib/scroll";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { SheetIndex } from "./SheetIndex";

/**
 * The drawing set's header. Left: logo and the sheet currently in view (so a
 * visitor always knows where they are). Right: shortcuts for employers and
 * candidates, the hiring CTA, and the Index, which lists every sheet. Along
 * the bottom edge, twelve segments mark progress through the set.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SheetId>("top");
  const index = sheets.findIndex((s) => s.id === active);

  useEffect(() => {
    const els = sheets.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1].target.id as SheetId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The temple theme: on while the Core Values section lies under the
  // header's bottom edge. The observer watches a 1px line at that edge, so the
  // header turns exactly as the maroon meets it, scrolling either way, and
  // can't flicker (one boundary, one observer). Rebuilt when the viewport or
  // header height changes, since rootMargin is in px.
  const header = useRef<HTMLElement>(null);
  const [cultural, setCultural] = useState(false);
  useEffect(() => {
    const section = document.getElementById("values");
    if (!section || !header.current) return;
    let io: IntersectionObserver | undefined;
    const observe = () => {
      io?.disconnect();
      const h = header.current?.offsetHeight ?? 0;
      io = new IntersectionObserver(([e]) => setCultural(e.isIntersecting), {
        rootMargin: `-${h}px 0px -${Math.max(0, window.innerHeight - h - 1)}px 0px`,
      });
      io.observe(section);
    };
    observe();
    const ro = new ResizeObserver(observe);
    ro.observe(header.current);
    window.addEventListener("resize", observe);
    return () => {
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);
  const t = cultural;
  const fade = "duration-300 ease-out";

  return (
    <>
      <header
        ref={header}
        data-theme={t ? "temple" : undefined}
        className={cn("fixed inset-x-0 top-0 z-50 backdrop-blur-sm transition-colors", fade, t ? "bg-[#2a0f13]/95" : "bg-offwhite/95")}
      >
        <div className="container-x flex h-16 items-center gap-4 lg:h-[4.5rem]">
          {/* On maroon the dark wordmark would vanish: it sits on a parchment plate instead, the asset unchanged */}
          <div className="relative shrink-0">
            <span
              aria-hidden
              className={cn(
                "absolute -inset-x-2 -inset-y-1 rounded-[2px] border border-[#c2a06a]/60 bg-[#efe4cc] transition-opacity",
                fade,
                t ? "opacity-100" : "opacity-0",
              )}
            />
            <Logo className="h-10 lg:h-11" />
          </div>
          <p
            className={cn(
              "hidden min-w-0 items-center border-l pl-4 transition-colors md:flex",
              fade,
              t ? "border-[#c2a06a]/35" : "border-navy/20",
            )}
          >
            <span
              className={cn(
                "text-[0.95rem] font-semibold tracking-[-0.01em] transition-colors",
                fade,
                t ? "text-[#efe4cc]" : "text-navy-deep",
              )}
            >
              RMines
            </span>
          </p>

          <nav aria-label="Primary" className="ml-auto hidden xl:block">
            <ul className="flex items-center">
              {quickNav.map((item) => {
                const isActive = `#${active}` === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={handleAnchorClick(item.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative block px-3 py-2 text-[0.92rem] font-medium transition-colors",
                        fade,
                        t
                          ? isActive
                            ? "text-[#c2a06a]"
                            : "text-[#efe4cc]/80 hover:text-[#efe4cc]"
                          : isActive
                            ? "text-green-deep"
                            : "text-navy-deep/80 hover:text-navy-deep",
                      )}
                    >
                      {item.label}
                      <span
                        className={cn(
                          "absolute inset-x-3 -bottom-0.5 h-px transition-[transform,background-color]",
                          t ? "bg-[#c2a06a]" : "bg-green-deep",
                          isActive ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-3">
            <div className="hidden sm:block">
              <ButtonLink href={primaryCta.href} onClick={handleAnchorClick(primaryCta.href)} variant={t ? "temple" : "primary"}>
                {primaryCta.label}
              </ButtonLink>
            </div>
            <button
              id="menu-toggle"
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close the sheet index" : "Open the sheet index"}
              aria-expanded={open}
              aria-controls="sheet-index"
              className={cn(
                "inline-flex h-11 items-center gap-2.5 rounded-[2px] border px-3.5 text-sm font-semibold transition-colors",
                fade,
                t
                  ? "border-[#c2a06a]/55 bg-transparent text-[#efe4cc] hover:border-[#c2a06a] hover:bg-[#c2a06a]/10"
                  : "border-navy/35 bg-offwhite text-navy-deep hover:border-navy-deep hover:bg-white",
              )}
            >
              <span aria-hidden className="grid grid-cols-2 gap-[3px]">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={cn("size-[5px] transition-colors", fade, open ? "bg-gold" : t ? "bg-[#c2a06a]" : "bg-navy-deep")} />
                ))}
              </span>
              {open ? "Close" : "Index"}
            </button>
          </div>
        </div>

        {/* Progress through the set: one segment per sheet */}
        <div aria-hidden className={cn("grid grid-cols-12 gap-px border-t transition-colors", fade, t ? "border-[#c2a06a]/30" : "border-navy/15")}>
          {sheets.map((s, i) => (
            <span
              key={s.id}
              className={cn(
                "h-[3px] transition-colors duration-500",
                i === index ? (t ? "bg-[#c2a06a]" : "bg-gold") : i < index ? (t ? "bg-[#efe4cc]/25" : "bg-navy/35") : "bg-transparent",
              )}
            />
          ))}
        </div>
      </header>

      <AnimatePresence>{open && <SheetIndex onClose={() => setOpen(false)} active={active} />}</AnimatePresence>
    </>
  );
}
