import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { company } from "@/lib/data/company";

const facts = [
  { label: "Established", value: "2016" },
  { label: "Headquarters", value: "Bangalore, India" },
  { label: "Industry focus", value: "Construction, real estate & allied sectors" },
  { label: "Presence", value: "India · Dubai · Kuwait · Japan" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative bg-white">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Copy column */}
          <div className="lg:col-span-6 lg:pt-6">
            <Reveal>
              <p className="eyebrow text-green-deep">About RMines</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 id="about-title" className="display-lg mt-5 text-navy-deep">
                People. <span className="text-green">Partnership.</span> Progress.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                Since 2016, RMines has been helping organizations build stronger teams through specialized
                recruitment and workforce solutions. Combining industry understanding with a people-first
                approach, we connect the right professionals with the right opportunities.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid max-w-xl grid-cols-1 border-t border-line sm:grid-cols-2">
                {facts.map((f, i) => (
                  <div
                    key={f.label}
                    className={[
                      "border-b border-line py-5",
                      i % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6",
                    ].join(" ")}
                  >
                    <dt className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">{f.label}</dt>
                    <dd className="mt-2 font-display text-[1.05rem] font-medium text-navy-deep">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.25}>
              <ButtonLink href="#leadership" variant="navy" className="mt-10">
                Discover RMines
              </ButtonLink>
            </Reveal>
          </div>

          {/* Image column */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-6 gap-3 sm:gap-4">
              <ImageReveal
                src="/images/about/about-architecture.jpg"
                alt="Glass office towers rising toward the sky"
                sizes="(min-width: 1024px) 34vw, 70vw"
                className="col-span-4 aspect-[3/4] rounded-[var(--radius-media)] bg-mint"
              />
              <div className="col-span-2 flex flex-col gap-3 sm:gap-4">
                <div className="flex flex-1 flex-col justify-end rounded-[var(--radius-media)] bg-mint p-4 sm:p-6">
                  <p className="font-display text-base leading-tight font-medium text-navy-deep sm:text-2xl">
                    People Powering <span className="text-green-deep">Progress</span>
                  </p>
                  <p className="mt-3 text-xs leading-snug text-navy/60 sm:text-sm">{company.logoTagline}</p>
                </div>
                <ImageReveal
                  src="/images/team/rmines-team-1.jpg"
                  alt="Members of the RMines talent acquisition team"
                  sizes="(min-width: 1024px) 17vw, 33vw"
                  className="aspect-[3/4] rounded-[var(--radius-media)] bg-mint"
                  imageClassName="object-[50%_70%]"
                  delay={0.15}
                />
              </div>
            </div>

            {/* Mission quote */}
            <Reveal delay={0.1} className="relative mt-4 rounded-[var(--radius-media)] bg-navy-deep p-7 text-white sm:mt-5 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Our mission</p>
              <blockquote className="mt-4 font-display text-lg leading-snug font-normal text-white/90 sm:text-xl">
                “{company.mission}”
              </blockquote>
            </Reveal>
          </div>
        </div>

        {/* Authentic team strip */}
        <Reveal className="mt-20 grid items-end gap-6 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-xl font-medium text-navy-deep">The people behind RMines</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              A Bangalore-based team of talent acquisition specialists — focused, hands-on and invested in
              every mandate.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-8 sm:gap-4">
            {["/images/team/rmines-team-2.jpg", "/images/team/rmines-team-3.jpg"].map((src, i) => (
              <div key={src} className="relative aspect-[12/5] overflow-hidden rounded-2xl bg-mint">
                <Image
                  src={src}
                  alt={i === 0 ? "The RMines team together in the office" : "The RMines team at a team gathering"}
                  fill
                  sizes="(min-width: 768px) 32vw, 48vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
