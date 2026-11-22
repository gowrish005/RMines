import Image from "next/image";
import { MapPin, Phone, Globe, ArrowUpRight } from "lucide-react";
import { company, telLink, whatsappLink } from "@/lib/data/company";
import { mainNav } from "@/lib/data/navigation";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { WhatsAppIcon, LinkedInIcon } from "@/components/ui/icons";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      {/* Oversized tagline as a quiet graphic layer */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden">
        <p className="translate-y-[18%] whitespace-nowrap text-center font-display text-[18vw] font-semibold leading-none tracking-[-0.06em] text-white/[0.03]">
          RMines
        </p>
      </div>

      <div className="container-x relative pt-20 pb-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-2xl bg-white px-4 py-3">
              <Image
                src="/images/brand/rmines-logo.png"
                alt="RMines — Delivering Rich Resources"
                width={684}
                height={284}
                sizes="160px"
                className="h-11 w-auto"
              />
            </div>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
              {company.legalName} connects exceptional talent with progressive organizations through
              industry-focused recruitment and workforce solutions. Established {company.established} in{" "}
              {company.city}.
            </p>
            <p className="mt-6 font-display text-lg font-medium text-white">
              People Powering <span className="text-green-bright">Progress</span>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Explore</h3>
              <ul className="mt-5 space-y-3 text-[0.92rem] text-white/70">
                {mainNav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="transition-colors hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Services</h3>
              <ul className="mt-5 space-y-3 text-[0.92rem] text-white/70">
                {services.map((s) => (
                  <li key={s.id}>
                    <a href="#services" className="transition-colors hover:text-white">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Industries</h3>
              <ul className="mt-5 space-y-3 text-[0.92rem] text-white/70">
                {industries.map((i) => (
                  <li key={i.id}>
                    <a href="#industries" className="transition-colors hover:text-white">
                      {i.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Get in touch</h3>
            <ul className="mt-5 space-y-4 text-[0.95rem] text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-green-bright" aria-hidden />
                {company.headquarters}
              </li>
              <li>
                <a href={telLink} className="flex gap-3 transition-colors hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-green-bright" aria-hidden />
                  {company.phone.display}
                </a>
              </li>
              {company.whatsapp.enabled && (
                <li>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-3 transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-green-bright" />
                    Chat on WhatsApp
                  </a>
                </li>
              )}
              <li>
                <a href={company.siteUrl} className="flex gap-3 transition-colors hover:text-white">
                  <Globe className="mt-0.5 size-4 shrink-0 text-green-bright" aria-hidden />
                  {company.websiteLabel}
                </a>
              </li>
            </ul>
            <a
              href="#careers"
              className="group mt-8 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium text-white transition-colors hover:border-green-bright"
            >
              Looking for your next role?
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
            {company.social.linkedin && (
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RMines on LinkedIn"
                className="mt-6 flex size-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-navy-deep"
              >
                <LinkedInIcon className="size-4" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 pb-16 text-xs sm:pb-0 text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {company.legalName}. All rights reserved.
          </p>
          <p>Talent Acquisition · Executive Search · HR Consulting</p>
        </div>
      </div>
    </footer>
  );
}
