"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { company, whatsappLink } from "@/lib/data/company";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Appears once the visitor has scrolled past the hero. */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!company.whatsapp.enabled) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with RMines on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-2 rounded-full bg-green pr-4 pl-4 text-white shadow-[0_18px_40px_-14px_rgb(8_122_58/0.8)] transition-colors hover:bg-green-deep sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon className="size-6" />
          <span className="hidden text-sm font-semibold sm:inline">Chat with us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
