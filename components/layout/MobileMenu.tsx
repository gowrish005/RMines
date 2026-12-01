"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Phone, ArrowRight } from "lucide-react";
import { mainNav, primaryCta } from "@/lib/data/navigation";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { handleAnchorClick } from "@/lib/scroll";

const ease = [0.16, 1, 0.3, 1] as const;

export function MobileMenu({ onClose, active }: { onClose: () => void; active: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const toggle = document.getElementById("menu-toggle");
        const f = [toggle, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-40 flex flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-navy-deep pt-[4.5rem] text-white lg:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.65, ease }}
    >
      {/* subtle brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-green/25 blur-3xl"
      />
      <nav aria-label="Mobile" className="container-x relative flex-1 pt-6">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {mainNav.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.05, ease }}
            >
              <a
                href={item.href}
                onClick={handleAnchorClick(item.href, onClose)}
                className={cn(
                  "group flex items-baseline gap-4 py-3.5 font-display text-[1.75rem] font-medium tracking-tight transition-colors sm:text-4xl",
                  active === item.href ? "text-white" : "text-white/75 hover:text-white",
                )}
              >
                <span className="w-6 font-sans text-xs font-medium text-gold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
                <ArrowRight
                  className="ml-auto size-5 -translate-x-2 self-center opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        className="container-x relative space-y-3 py-8"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55, ease }}
      >
        <a
          href={primaryCta.href}
          onClick={handleAnchorClick(primaryCta.href, onClose)}
          className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-green px-5 py-2 text-center text-[0.95rem] leading-tight font-semibold text-white"
        >
          {primaryCta.label}
          <ArrowRight className="size-4" aria-hidden />
        </a>
        <div className="grid grid-cols-2 gap-3">
          <a
            href={telLink}
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-medium"
          >
            <Phone className="size-4" aria-hidden /> Call us
          </a>
          {company.whatsapp.enabled && (
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 text-sm font-medium"
            >
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          )}
        </div>
        <p className="pt-2 text-center text-xs text-white/50">{company.tagline}</p>
      </motion.div>
    </motion.div>
  );
}
