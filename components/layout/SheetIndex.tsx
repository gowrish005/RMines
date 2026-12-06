"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Phone } from "lucide-react";
import { candidateCta, primaryCta, sheetNo, sheets, type SheetId } from "@/lib/data/navigation";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { handleAnchorClick } from "@/lib/scroll";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The index of the drawing set: every sheet, numbered, with its drawing type,
 * the current one marked. Opens from the header on every screen size. Traps
 * focus, closes on Escape, and locks page scroll while open.
 */
export function SheetIndex({ onClose, active }: { onClose: () => void; active: SheetId }) {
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
    // Safari's default Tab order skips links, so focus can leave by other routes; always bring it back.
    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as Node;
      if (panelRef.current && !panelRef.current.contains(t) && t !== document.getElementById("menu-toggle")) {
        panelRef.current.querySelector<HTMLElement>("a")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [onClose]);

  return (
    <motion.div
      id="sheet-index"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Sheet index"
      className="fixed inset-0 z-40 flex flex-col overflow-x-hidden overflow-y-auto overscroll-contain bg-navy-deep pt-[4.25rem] text-white lg:pt-[4.75rem]"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.6, ease }}
    >
      <div aria-hidden className="hatch-rock pointer-events-none absolute inset-0 text-white/5" />
      <nav aria-label="Sheet index" className="container-x relative flex-1 pt-8">
        <p className="annot text-gold">Index · {sheets.length} sheets</p>
        <ol className="mt-5 grid border-t border-white/15 lg:grid-cols-2 lg:gap-x-12">
          {sheets.map((s, i) => (
            <motion.li
              key={s.id}
              className="border-b border-white/15"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 + i * 0.03, ease }}
            >
              <a
                href={`#${s.id}`}
                onClick={handleAnchorClick(`#${s.id}`, onClose)}
                aria-current={active === s.id ? "location" : undefined}
                className={cn(
                  "group grid grid-cols-[3.25rem_1fr_auto] items-baseline gap-3 py-3 transition-colors sm:py-3.5",
                  active === s.id ? "text-white" : "text-white/70 hover:text-white",
                )}
              >
                <span className={cn("annot tabular-nums", active === s.id ? "text-gold" : "text-white/45")}>{sheetNo(s.id)}</span>
                <span className="font-display text-2xl font-medium tracking-tight sm:text-3xl">{s.title}</span>
                <span className="annot hidden text-white/40 sm:block">{s.kind}</span>
              </a>
            </motion.li>
          ))}
        </ol>
      </nav>

      <motion.div
        className="container-x relative grid gap-3 py-8 sm:grid-cols-2 lg:grid-cols-4"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45, ease }}
      >
        <a
          href={primaryCta.href}
          onClick={handleAnchorClick(primaryCta.href, onClose)}
          className="flex min-h-12 items-center justify-center rounded-[2px] bg-green-deep px-5 text-center text-[0.95rem] font-semibold text-white hover:bg-green"
        >
          {primaryCta.label}
        </a>
        <a
          href={candidateCta.href}
          onClick={handleAnchorClick(candidateCta.href, onClose)}
          className="flex min-h-12 items-center justify-center rounded-[2px] border border-white/30 px-5 text-center text-[0.95rem] font-semibold hover:border-white"
        >
          {candidateCta.label}
        </a>
        <a href={telLink} className="flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-white/20 text-sm font-medium hover:border-white">
          <Phone className="size-4" aria-hidden /> {company.phone.display}
        </a>
        {company.whatsapp.enabled && (
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-white/20 text-sm font-medium hover:border-white"
          >
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}
