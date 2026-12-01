"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { mainNav, primaryCta } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";
import { handleAnchorClick } from "@/lib/scroll";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#top");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Transparent while the hero is behind the bar; solid once it scrolls past.
    const onScroll = () => {
      const hero = document.getElementById("top");
      const edge = hero ? hero.offsetHeight - 96 : 24;
      setScrolled(window.scrollY > Math.max(24, edge));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const ids = mainNav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(`#${visible[visible.length - 1].target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "transition-[box-shadow,background-color,backdrop-filter,border-radius] duration-500",
            scrolled || open
              ? "rounded-b-[1.75rem] bg-white/95 shadow-[0_12px_32px_-18px_rgb(9_28_51/0.35)] backdrop-blur-md md:rounded-b-[2.5rem]"
              : "rounded-b-[1.75rem] bg-white/0 md:rounded-b-[2.5rem]",
          )}
        >
          <div
            className={cn(
              "container-x flex items-center justify-between gap-4 transition-[height] duration-500 xl:grid xl:grid-cols-[1fr_auto_1fr]",
              scrolled || open ? "h-[4.25rem] lg:h-[4.75rem]" : "h-[4.5rem] lg:h-[5.5rem]",
            )}
          >
            <Logo className={cn("transition-[height] duration-500", scrolled ? "h-10 lg:h-11" : "h-11 lg:h-14")} />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-2">
                {mainNav.map((item) => {
                  const isActive = active === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={handleAnchorClick(item.href)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "group relative block px-2.5 py-2 text-[0.92rem] font-medium transition-colors xl:px-3.5",
                          isActive ? "text-green-deep" : "text-navy-deep/80 hover:text-navy-deep",
                        )}
                      >
                        {item.label}
                        <span
                          className={cn(
                            "absolute inset-x-2.5 -bottom-0.5 h-[2px] origin-left rounded-full bg-green transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] xl:inset-x-3.5",
                            isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
                          )}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center justify-end gap-3">
              <div className="hidden md:block">
                <ButtonLink href={primaryCta.href} variant="forest" onClick={handleAnchorClick(primaryCta.href)}>
                  {primaryCta.label}
                </ButtonLink>
              </div>
              <button
                id="menu-toggle"
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="relative inline-flex size-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy-deep transition-colors hover:bg-mint lg:hidden"
              >
                <span aria-hidden className="relative block h-3.5 w-5">
                  <span
                    className={cn(
                      "absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute top-1/2 left-0 h-[2px] -translate-y-1/2 rounded-full bg-current transition-all duration-300",
                      open ? "w-0 opacity-0" : "w-3.5 opacity-100",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && <MobileMenu onClose={() => setOpen(false)} active={active} />}
      </AnimatePresence>

      {/* Hairline reading-progress accent */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[51] h-[2px] origin-left bg-gradient-to-r from-green to-gold"
        style={{ scaleX: scrollYProgress }}
      />
    </>
  );
}
