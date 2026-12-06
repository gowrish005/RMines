import Image from "next/image";
import { leadership } from "@/lib/data/company";
import { intros } from "@/lib/data/story";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";

const team = [
  { src: "/images/team/rmines-team-2.jpg", alt: "The RMines team together in the office" },
  { src: "/images/team/rmines-team-3.jpg", alt: "The RMines team at a team gathering" },
];

/**
 * S-08 Leadership and people. Both founders in identical frames, side by side
 * and given equal weight, followed by the team they lead. Server-rendered.
 */
export function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="section-y relative bg-offwhite">
      <div className="container-x">
        <SheetStrip id="leadership" />
        <SheetTitle id="leadership-title" lines={intros.leadership.title} className="mt-10 max-w-3xl" />

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-8 lg:mt-16 lg:gap-12">
          {leadership.map((person, i) => (
            <article key={person.id} aria-labelledby={`${person.id}-name`} className="flex flex-col">
              <figure className="w-full max-w-72 sm:max-w-104">
                <div className="relative aspect-[4/5] overflow-hidden border border-navy/25 bg-mint">
                  <Image src={person.image} alt={person.imageAlt} fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover object-top" />
                  <CropMarks />
                </div>
                <figcaption className="annot mt-3 text-muted">Portrait {String(i + 1).padStart(2, "0")}</figcaption>
              </figure>
              <p className="annot mt-8 text-gold-deep">{person.role}</p>
              <h3 id={`${person.id}-name`} className="mt-2 font-display text-4xl font-medium tracking-[-0.03em] text-navy-deep sm:text-5xl">
                {person.name}
              </h3>
              <p className="mt-5 flex-1 leading-relaxed text-muted sm:text-lg">{person.bio}</p>
              <ul className="mt-6 flex flex-wrap border-t border-navy/20 pt-4 text-sm text-navy-deep">
                {person.focus.map((f, fi) => (
                  <li key={f} className="flex items-center">
                    {fi > 0 && <span aria-hidden className="mx-3 text-gold">/</span>}
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* The team */}
        <div className="mt-20 grid items-end gap-6 border-t border-navy/25 pt-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-xl font-medium text-navy-deep">The people behind RMines</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{intros.leadership.team}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-8">
            {team.map((t, i) => (
              <figure key={t.src}>
                <div className="relative aspect-[12/7] overflow-hidden border border-navy/25 bg-mint">
                  <Image src={t.src} alt={t.alt} fill sizes="(min-width: 768px) 32vw, 46vw" className="object-cover" />
                </div>
                <figcaption className="annot mt-2 text-muted">Fig. {i + 2}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Printer's crop marks at the four corners of a frame. */
function CropMarks() {
  const corner = "absolute size-4 border-offwhite";
  return (
    <span aria-hidden>
      <span className={`${corner} top-2 left-2 border-t border-l`} />
      <span className={`${corner} top-2 right-2 border-t border-r`} />
      <span className={`${corner} bottom-2 left-2 border-b border-l`} />
      <span className={`${corner} right-2 bottom-2 border-r border-b`} />
    </span>
  );
}
