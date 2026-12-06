import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { sheets } from "@/lib/data/navigation";
import { WhatsAppIcon, LinkedInIcon } from "@/components/ui/icons";
import { ButtonLink } from "@/components/ui/Button";
import { CurrentYear } from "./CurrentYear";

const exploreLinks = [
  { label: "What we do", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "How we work", href: "#approach" },
  { label: "Why RMines", href: "#why-rmines" },
];

const companyLinks = [
  { label: "Leadership", href: "#leadership" },
  { label: "Core values", href: "#values" },
  { label: "Global presence", href: "#presence" },
  { label: "Careers", href: "#careers" },
];

/** The final chapter: a bold closing statement, then navigation and contact. */
export function Footer() {
  return (
    <footer className="relative bg-navy-deep/90 text-white backdrop-blur-xl">
      {/* Glass top edge */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent" />

      {/* RMINES brand watermark — oversized, low opacity, full-bleed */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 select-none overflow-hidden">
        <p className="whitespace-nowrap text-center font-display text-[clamp(10rem,22vw,26rem)] font-black leading-[0.82] tracking-[-0.04em] text-white/[0.045]">
          RMINES
        </p>
      </div>

      {/* ── Closing statement ───────────────────────────────── */}
      <div className="container-x relative pt-24 pb-20 md:pt-32 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="annot mb-6 text-gold/75">Est. {company.established} · Bangalore, India</p>
            <h2 className="font-display text-[clamp(3rem,2rem+5vw,6rem)] font-bold leading-[1.0] tracking-[-0.025em]">
              People
              <br />
              Powering
              <br />
              <span className="text-gold">Progress.</span>
            </h2>
          </div>
          <div className="lg:pb-2">
            <p className="max-w-xs text-[1.05rem] leading-relaxed text-white/60 lg:max-w-sm">
              {company.supportingLine}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="#contact" variant="primary" size="lg">
                Discuss Your Hiring Needs
              </ButtonLink>
              <a
                href="#careers"
                className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
              >
                Looking for your next role
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Antique-gold separator ─────────────────────────── */}
      <div aria-hidden className="container-x relative">
        <div className="h-px bg-gradient-to-r from-transparent via-[#c2a06a]/45 to-transparent" />
      </div>

      {/* ── Main footer grid ───────────────────────────────── */}
      <div className="container-x relative pt-14 pb-10 md:pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-[2px] bg-white px-4 py-3">
              <Image
                src="/images/brand/rmines-logo.png"
                alt="RMines — Delivering Rich Resources"
                width={684}
                height={284}
                sizes="160px"
                className="h-10 w-auto"
              />
            </div>
            <p className="mt-5 max-w-[22rem] text-[0.88rem] leading-relaxed text-white/50">
              {company.legalName} · connecting exceptional talent with progressive organisations through
              industry-focused recruitment and workforce solutions.
            </p>
            {company.social.linkedin && (
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RMines on LinkedIn"
                className="mt-6 inline-flex size-9 items-center justify-center rounded-[2px] border border-white/20 transition-colors hover:bg-white hover:text-navy-deep"
              >
                <LinkedInIcon className="size-4" />
              </a>
            )}
          </div>

          {/* Navigation columns */}
          <nav
            aria-label="Site navigation"
            className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-3"
          >
            <div>
              <h3 className="annot text-gold">Explore</h3>
              <ul className="mt-5 space-y-3 text-[0.88rem] text-white/60">
                {exploreLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="annot text-gold">Company</h3>
              <ul className="mt-5 space-y-3 text-[0.88rem] text-white/60">
                {companyLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="annot text-gold">Connect</h3>
              <ul className="mt-5 space-y-3 text-[0.88rem] text-white/60">
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Contact us
                  </a>
                </li>
                <li>
                  <a href={telLink} className="transition-colors hover:text-white">
                    {company.phone.display}
                  </a>
                </li>
                {company.whatsapp.enabled && (
                  <li>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-white"
                    >
                      <WhatsAppIcon className="size-3.5 shrink-0 text-gold" />
                      Chat on WhatsApp
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-6 text-[0.78rem] leading-relaxed text-white/30">{company.headquarters}</p>
            </div>
          </nav>
        </div>
      </div>

      {/* ── Bottom strip ───────────────────────────────────── */}
      <div className="relative border-t border-white/[0.08]">
        <div className="container-x flex flex-col gap-3 py-5 text-[0.75rem] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {company.legalName}. All rights reserved.
          </p>
          <p className="annot text-white/20">End of set · {sheets.length} sheets</p>
        </div>
      </div>
    </footer>
  );
}
