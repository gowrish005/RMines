import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";
import { intros } from "@/lib/data/story";
import { primaryCta } from "@/lib/data/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";
import { schematics } from "./services/Schematics";

/**
 * S-04 What we do. The six services as a detail sheet: one numbered detail
 * per service, each with a schematic drawn from its own highlights, the
 * published description, and a route to the enquiry form. Server-rendered,
 * nothing hidden behind interaction.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <SheetStrip id="services" />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <SheetTitle id="services-title" lines={intros.services.title} className="lg:col-span-8" />
          <p className="max-w-sm leading-relaxed text-muted lg:col-span-4 lg:pb-2">{intros.services.body}</p>
        </div>

        <ol className="mt-14 grid border-t border-l border-navy/25 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((s, i) => {
            const Schematic = schematics[s.id];
            return (
              <li key={s.id} id={`service-${s.id}`} className="flex flex-col border-r border-b border-navy/25 bg-white/45 p-6 sm:p-7">
                <p className="annot flex items-center gap-3 text-muted">
                  <span className="grid size-7 place-items-center rounded-full border border-navy/60 text-[0.65rem] text-navy-deep tabular-nums">
                    {i + 1}
                  </span>
                  Detail {String(i + 1).padStart(2, "0")}
                </p>
                <div className="mx-auto mt-6 w-full max-w-[14rem] border-b border-navy/15 pb-6 sm:max-w-none">{Schematic && <Schematic />}</div>
                <h3 className="mt-6 font-display text-2xl leading-tight font-medium tracking-[-0.02em] text-navy-deep">{s.title}</h3>
                <p className="mt-1.5 font-display text-[0.98rem] text-green-deep">{s.short}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-navy-deep">
                  {s.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5">
                      <span aria-hidden className="h-px w-3 shrink-0 bg-gold" />
                      {h}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="group mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy-deep underline decoration-gold underline-offset-[5px] hover:decoration-green"
                >
                  Discuss this service
                  <span className="sr-only">: {s.title}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col gap-4 border border-navy/25 bg-white/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <p className="font-display text-lg font-medium text-navy-deep">
            Not sure which fits? <span className="text-muted">Tell us what you need to hire for.</span>
          </p>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
