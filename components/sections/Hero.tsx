import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SheetStrip } from "@/components/ui/SheetStrip";
import { CONTOURS } from "@/components/sections/story/contours";
import { cover, published } from "@/lib/data/story";

/**
 * S-01 Cover. The headline and the two audience routes, beside the site's
 * central image: the magnifier from the RMines logo held over a contour plan,
 * and through it, people. Server-rendered and animated with CSS only, so it
 * is complete before (and without) JavaScript; the preloader pauses these
 * animations until it exits (see globals.css).
 */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-offwhite pt-[5.5rem] lg:pt-24">
      <div className="container-x">
        <SheetStrip id="top" />

        <div className="grid gap-12 pt-10 pb-12 lg:grid-cols-12 lg:gap-8 lg:pt-14 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="annot animate-rise text-navy-deep [animation-delay:100ms]">{cover.eyebrow}</p>
            <h1
              id="hero-title"
              className="mt-5 font-display text-[clamp(2.4rem,1.2rem+4.6vw,5.4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-navy-deep"
            >
              {cover.title.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <span
                    className={`animate-rise block ${i === 1 ? "text-green-deep" : ""}`}
                    style={{ animationDelay: `${180 + i * 110}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-muted [animation-delay:420ms]">{cover.intro}</p>

            {/* Two routes, one per audience */}
            <div className="animate-rise mt-10 grid border border-navy/25 bg-white/60 [animation-delay:540ms] sm:grid-cols-2">
              {cover.routes.map((r, i) => (
                <div key={r.audience} className={`flex flex-col p-5 sm:p-6 ${i === 1 ? "border-navy/25 max-sm:border-t sm:border-l" : ""}`}>
                  <p className="annot text-gold-deep">{r.audience}</p>
                  <p className="mt-2 font-display text-xl font-medium text-navy-deep">{r.title}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.body}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <ButtonLink href={r.cta.href} variant={i === 0 ? "primary" : "navy"}>
                      {r.cta.label}
                    </ButtonLink>
                    {"more" in r && r.more && (
                      <a href={r.more.href} className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep underline decoration-gold underline-offset-[5px]">
                        {r.more.label}
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Lens />
          </div>
        </div>

        {/* Cover title block: the figures on record */}
        <dl className="animate-fade grid grid-cols-2 border-t border-navy/25 [animation-delay:700ms] sm:grid-cols-3 lg:grid-cols-6">
          {cover.facts.map((f) => (
            <Cell key={f.label} label={f.label}>
              <span className="text-base sm:text-lg">{f.value}</span>
            </Cell>
          ))}
          {published.map((s) => (
            <Cell key={s.id} label={s.label}>
              <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} locale={s.locale} animateValue={s.animate !== false} />
            </Cell>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Cell({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col-reverse justify-end border-b border-navy/15 py-4 pr-4 sm:py-5 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-5">
      <dt className="mt-1.5 text-xs leading-snug text-muted">{label}</dt>
      <dd className="font-display text-2xl leading-none font-medium tracking-[-0.02em] text-navy-deep tabular-nums sm:text-[1.75rem]">
        {children}
      </dd>
    </div>
  );
}

/** The logo's magnifier over a contour plan; inside the lens, the team. */
function Lens() {
  return (
    <figure className="relative mx-auto w-full max-w-[32rem]">
      <div className="relative aspect-square border border-navy/25 bg-white/50 outline-1 outline-offset-[6px] outline-navy/15">
        <svg viewBox="40 60 520 520" aria-hidden className="absolute inset-0 size-full text-navy" fill="none" stroke="currentColor" preserveAspectRatio="xMidYMid slice">
          {CONTOURS.map((d, i) => (
            <path
              key={i}
              d={d}
              pathLength={1}
              className={`[stroke-dasharray:1] [stroke-dashoffset:1] animate-[draw_2.2s_cubic-bezier(0.16,1,0.3,1)_forwards] ${i % 5 === 4 ? "stroke-navy/45 [stroke-width:1.3]" : "stroke-navy/22 [stroke-width:0.8]"}`}
              style={{ animationDelay: `${300 + i * 70}ms` }}
            />
          ))}
        </svg>
        <p aria-hidden className="annot absolute top-3 left-3 text-muted">Plan</p>

        {/* Lens: ring, handle and reticle ticks; the photo is revealed inside */}
        <div className="absolute top-[13%] left-[20%] aspect-square w-[60%]">
          <span aria-hidden className="absolute -bottom-[17%] -left-[17%] h-[30%] w-[9%] origin-top rotate-45 rounded-[2px] bg-green-deep" />
          <div className="animate-lens absolute inset-0 overflow-hidden rounded-full border-[7px] border-green-deep bg-mint [animation-delay:600ms]">
            <Image src={cover.figure.src} alt={cover.figure.alt} fill preload sizes="(min-width: 1024px) 18rem, 60vw" className="object-cover object-[50%_40%]" />
          </div>
          <svg viewBox="-50 -50 100 100" aria-hidden className="pointer-events-none absolute -inset-[9%] text-navy/55" fill="none" stroke="currentColor" strokeWidth={0.5}>
            <path d="M0-50V-44M0 44V50M-50 0H-44M44 0H50" />
          </svg>
        </div>
      </div>
      <figcaption className="annot mt-4 text-muted">{cover.figure.caption}</figcaption>
    </figure>
  );
}
