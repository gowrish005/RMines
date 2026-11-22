"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Search, Target, ClipboardCheck, Handshake } from "lucide-react";
import { approach } from "@/lib/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Search, Target, ClipboardCheck, Handshake];

export function Approach() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="approach" aria-labelledby="approach-title" className="section-y relative bg-mint">
      <div className="container-x">
        <SectionHeading
          id="approach-title"
          eyebrow="Our Approach"
          align="center"
          title={
            <>
              From understanding needs <span className="text-green-deep">to building teams.</span>
            </>
          }
          intro="A clear, four-stage process that keeps every mandate focused on fit — for the role, the team and the organisation."
        />

        <div ref={ref} className="relative mt-16 lg:mt-20">
          {/* Horizontal track (desktop) */}
          <div aria-hidden className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-green/20 lg:block">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-green" />
          </div>
          {/* Vertical track (mobile/tablet) */}
          <div aria-hidden className="absolute top-2 bottom-2 left-7 w-px bg-green/20 lg:hidden">
            <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-green" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {approach.map((stage, i) => {
              const Icon = icons[i];
              return (
                <Reveal
                  as="li"
                  key={stage.step}
                  delay={i * 0.1}
                  className="relative grid grid-cols-[3.5rem_1fr] gap-5 lg:grid-cols-1 lg:gap-0 lg:text-center"
                >
                  <div className="relative z-10 flex size-14 items-center justify-center rounded-full border border-green/30 bg-white text-green-deep shadow-soft lg:mx-auto">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <div className="lg:mt-8">
                    <p className="text-xs font-semibold tracking-[0.18em] text-green-deep uppercase">
                      Stage {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium text-navy-deep sm:text-[1.75rem]">
                      {stage.step}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted lg:mx-auto lg:max-w-[16rem]">{stage.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
