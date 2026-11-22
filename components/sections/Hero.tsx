import Image from "next/image";
import { MapPin, CalendarDays, Globe2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { company } from "@/lib/data/company";

const facts = [
  { icon: CalendarDays, label: "Established", render: <>Est. {company.established}</> },
  { icon: MapPin, label: "Headquarters", render: <>Bangalore HQ</> },
  { icon: Globe2, label: "Presence", render: <>India · Dubai · Kuwait · Japan</> },
];

/**
 * Centered hero framed by the symmetrical architectural photograph.
 * Server-rendered; animates with CSS keyframes only so it is complete
 * before (and without) JavaScript. The preloader pauses these animations
 * until it begins to exit (see globals.css).
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(40rem,100svh)] items-center justify-center overflow-hidden bg-[#cfe3f3] px-5 pt-28 pb-16 sm:px-8 md:pt-32 lg:pt-36 lg:pb-[6.5rem]"
    >
      {/* Background photograph: buildings frame the open centre */}
      <Image
        src="/hero.png"
        alt="Glass office towers on either side of a sunset city skyline above green tree canopy"
        fill
        preload
        fetchPriority="high"
        quality={85}
        sizes="100vw"
        className="-z-20 object-cover object-[50%_50%]"
      />
      {/* Extremely subtle readability veil: stronger on narrow screens, soft centre glow on wide ones */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-white/35 md:bg-white/10 lg:bg-[radial-gradient(ellipse_48%_62%_at_50%_50%,rgb(255_255_255/0.55),rgb(255_255_255/0.2)_55%,transparent_80%)]"
      />
      {/* Soft fade into the next (navy) section */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white/30 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="eyebrow animate-rise text-center text-[0.66rem] font-semibold text-navy-deep before:hidden sm:text-xs sm:before:block [animation-delay:100ms]">
          Talent Acquisition · Executive Search · HR Consulting
        </p>

        <h1
          id="hero-title"
          className="mt-5 font-semibold tracking-[-0.035em] text-navy-deep text-[clamp(2.1rem,0.9rem+4.4vw,4.6rem)] leading-[1.04]"
        >
          <span className="block overflow-hidden pb-[0.05em]">
            <span className="animate-rise block [animation-delay:180ms]">Great Businesses</span>
          </span>
          <span className="block overflow-hidden pb-[0.05em]">
            <span className="animate-rise block [animation-delay:280ms]">Are Built By</span>
          </span>
          <span className="block overflow-hidden pb-[0.16em]">
            <span className="animate-rise relative inline-block [animation-delay:380ms]">
              <span className="text-green-deep">The Right People.</span>
              <svg
                aria-hidden
                viewBox="0 0 400 18"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.02em] left-[4%] h-[0.14em] w-[86%] text-gold"
              >
                <path
                  d="M2 13 C 90 3, 210 3, 398 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength={1}
                  className="[stroke-dasharray:1] [stroke-dashoffset:1] motion-safe:animate-[draw_1.4s_0.9s_cubic-bezier(0.16,1,0.3,1)_forwards] motion-reduce:[stroke-dashoffset:0]"
                />
              </svg>
            </span>
          </span>
        </h1>

        <p className="animate-rise mt-5 max-w-[34rem] text-[1rem] leading-relaxed text-navy/80 [animation-delay:520ms] sm:text-[1.1rem]">
          We connect ambitious organizations with exceptional talent through specialized recruitment, executive
          search, and workforce solutions.
        </p>

        <div className="animate-rise mt-7 flex w-full flex-col items-stretch gap-3 [animation-delay:640ms] sm:w-auto sm:flex-row sm:items-center">
          <ButtonLink href="#contact" size="lg" variant="forest" className="sm:min-w-[13.5rem]">
            Let&apos;s Build Your Team
          </ButtonLink>
          <ButtonLink href="#services" size="lg" variant="glass" className="sm:min-w-[13.5rem]">
            Explore Our Expertise
          </ButtonLink>
        </div>

        <ul className="animate-fade mt-8 flex flex-col items-center gap-3 text-[0.92rem] font-medium text-navy-deep [text-shadow:0_0_14px_rgb(255_255_255/0.9),0_0_4px_rgb(255_255_255/0.7)] [animation-delay:800ms] sm:flex-row sm:gap-0">
          {facts.map(({ icon: Icon, label, render }) => (
            <li
              key={label}
              className="flex items-center gap-2.5 sm:px-6 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:border-navy/25"
            >
              <Icon className="size-[1.15rem] text-green-deep" aria-hidden />
              <span className="sr-only">{label}: </span>
              <span>{render}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
