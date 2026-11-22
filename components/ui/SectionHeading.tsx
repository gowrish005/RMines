import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  id?: string;
  className?: string;
  size?: "lg" | "md";
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  id,
  className,
  size = "lg",
}: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <Reveal>
        <p className={cn("eyebrow", dark ? "text-gold" : "text-green-deep", align === "center" && "justify-center")}>
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={cn(
            size === "lg" ? "display-lg" : "display-md",
            "mt-5",
            dark ? "text-white" : "text-navy-deep",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-6 text-[1.05rem] leading-relaxed md:text-lg",
              dark ? "text-white/70" : "text-muted",
              align === "center" && "mx-auto max-w-2xl",
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
