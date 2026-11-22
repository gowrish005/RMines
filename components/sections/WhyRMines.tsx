import { whyRMines } from "@/lib/data/company";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export function WhyRMines() {
  return (
    <section id="why-rmines" aria-labelledby="why-title" className="section-y relative bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Sticky editorial column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow text-green-deep">Why RMines</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="why-title" className="display-lg mt-5 text-navy-deep">
                More than recruitment. <span className="text-green">A strategic talent partnership.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                Hiring well in specialised industries takes more than a database. It takes people who understand
                the work, the market and your organisation.
              </p>
            </Reveal>
            <ImageReveal
              src="/images/about/why-architecture.jpg"
              alt="Contemporary glass and steel architecture"
              sizes="(min-width: 1024px) 36vw, 92vw"
              className="mt-10 hidden aspect-[16/10] rounded-[var(--radius-media)] bg-mint lg:block"
              delay={0.1}
            />
          </div>
        </div>

        {/* Numbered principles */}
        <div className="lg:col-span-7">
          <ol className="border-t border-line">
            {whyRMines.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={0.04 * i}
                className="group grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-line py-7 sm:grid-cols-[4.5rem_1fr] sm:py-8"
              >
                <span className="font-display text-2xl font-light text-gold tabular-nums transition-colors duration-500 group-hover:text-green sm:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium text-navy-deep sm:text-[1.4rem]">{item.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10">
            <ButtonLink href="#contact" variant="primary" size="lg">
              Start a hiring conversation
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
