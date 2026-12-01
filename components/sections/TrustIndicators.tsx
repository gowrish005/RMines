import { stats } from "@/lib/data/company";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Reveal } from "@/components/ui/Reveal";

export function TrustIndicators() {
  const published = stats.filter((s) => s.publish);

  return (
    <section aria-label="RMines at a glance" className="relative bg-navy-deep text-white">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
      />
      <div className="container-x">
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {published.map((s, i) => (
            <Reveal
              as="li"
              key={s.id}
              delay={i * 0.08}
              className={[
                "relative min-w-0 py-8 sm:py-14 lg:py-16",
                // hairline dividers that adapt to the 2- and 4-column grids
                i % 2 === 1 ? "pl-4 sm:pl-10" : "pr-3 sm:pr-4",
                i % 2 === 1 ? "border-l border-white/10" : "",
                i >= 2 ? "border-t border-white/10 lg:border-t-0" : "",
                "lg:px-10 lg:first:pl-0",
                i === 2 ? "lg:border-l lg:border-white/10" : "",
              ].join(" ")}
            >
              <p className="font-display text-[1.75rem] leading-none min-[380px]:text-[2.1rem] font-light tracking-[-0.03em] sm:text-5xl xl:text-[3.5rem]">
                <AnimatedCounter
                  value={s.value}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  locale={s.locale}
                  animateValue={s.animate !== false}
                />
              </p>
              <p className="mt-3 max-w-[14rem] text-[0.82rem] leading-snug text-white/60 sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
