import { whyRMines } from "@/lib/data/company";
import { intros } from "@/lib/data/story";
import { primaryCta } from "@/lib/data/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { SheetStrip, SheetTitle } from "@/components/ui/SheetStrip";

/**
 * S-07 Why RMines, as a specification: each published differentiator is a
 * numbered clause in a schedule, the way a drawing set states what is
 * required. Server-rendered.
 */
export function WhyRMines() {
  return (
    <section id="why-rmines" aria-labelledby="why-title" className="section-y relative bg-white">
      <div className="container-x">
        <SheetStrip id="why-rmines" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SheetTitle id="why-title" lines={intros.why.title} />
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{intros.why.body}</p>
              <ButtonLink href={primaryCta.href} size="lg" className="mt-9">
                Start a hiring conversation
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div aria-hidden className="annot grid grid-cols-[4rem_1fr] border-b border-navy pb-2 text-muted sm:grid-cols-[5rem_1fr]">
              <span>Clause</span>
              <span>Specification</span>
            </div>
            <ol>
              {whyRMines.map((item, i) => (
                <li key={item.title} className="grid grid-cols-[4rem_1fr] border-b border-navy/15 py-6 sm:grid-cols-[5rem_1fr] sm:py-7">
                  <span className="font-display text-lg text-gold-deep tabular-nums">7.{i + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-navy-deep sm:text-[1.4rem]">{item.title}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
