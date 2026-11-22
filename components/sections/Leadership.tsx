import { leadership } from "@/lib/data/company";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-green-deep">Leadership</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="leadership-title" className="display-lg mt-5 text-navy-deep">
                Leadership that understands <span className="text-green">people and business.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-28">
          {leadership.map((person, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={person.id}
                aria-labelledby={`${person.id}-name`}
                className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12"
              >
                <div
                  className={cn(
                    "relative md:col-span-5",
                    reversed ? "md:order-2 md:col-start-8" : "md:col-start-1",
                  )}
                >
                  {/* Brand frame offset behind portrait */}
                  <div
                    aria-hidden
                    className={cn(
                      "absolute inset-0 translate-y-5 rounded-[var(--radius-media)]",
                      reversed ? "-translate-x-5 bg-navy" : "translate-x-5 bg-green",
                    )}
                  />
                  <ImageReveal
                    src={person.image}
                    alt={person.imageAlt}
                    sizes="(min-width: 768px) 38vw, 88vw"
                    className="relative mx-auto aspect-[4/5] max-w-sm rounded-[var(--radius-media)] bg-mint md:max-w-none"
                    imageClassName="object-top"
                    direction={reversed ? "right" : "left"}
                  />
                </div>

                <div
                  className={cn(
                    "md:col-span-7 lg:col-span-6",
                    reversed ? "md:order-1 md:col-start-1" : "md:col-start-7 lg:col-start-7",
                  )}
                >
                  <Reveal>
                    <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{person.role}</p>
                  </Reveal>
                  <Reveal delay={0.06}>
                    <h3
                      id={`${person.id}-name`}
                      className="mt-3 font-display text-4xl font-medium tracking-[-0.03em] text-navy-deep sm:text-5xl"
                    >
                      {person.name}
                    </h3>
                  </Reveal>
                  <Reveal delay={0.12}>
                    <p className="mt-6 border-l-2 border-green pl-5 text-lg leading-relaxed text-muted">
                      {person.bio}
                    </p>
                  </Reveal>
                  <Reveal delay={0.18}>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {person.focus.map((f) => (
                        <li key={f} className="rounded-full border border-navy/12 bg-white px-4 py-2 text-sm text-navy">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
