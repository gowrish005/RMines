import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "forest" | "glass" | "navy" | "outline" | "outline-light" | "ghost" | "light" | "temple";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 max-w-full overflow-hidden rounded-[2px] text-center leading-tight sm:whitespace-nowrap font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-green-deep text-white hover:bg-[#066230]",
  forest: "bg-green-deep text-white hover:bg-[#066230]",
  glass: "border border-navy/35 bg-offwhite text-navy-deep hover:border-navy-deep hover:bg-white",
  navy: "bg-navy text-white hover:bg-navy-deep",
  outline: "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
  "outline-light": "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy-deep",
  ghost: "text-navy hover:text-green-deep",
  light: "bg-white text-navy-deep hover:bg-mint",
  temple: "bg-[#c2a06a] text-[#2a0f13] hover:bg-[#d4b783]",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2 text-[0.9rem]",
  lg: "min-h-13 px-6 py-2.5 text-[0.95rem] sm:px-7",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode | false;
  children: ReactNode;
  className?: string;
};

function Inner({ children, icon }: { children: ReactNode; icon?: ReactNode | false }) {
  return (
    <>
      <span className="relative">{children}</span>
      {icon !== false && (
        <span className="relative inline-flex size-4 items-center justify-center overflow-hidden">
          <span className="absolute transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-5 group-hover/btn:-translate-y-5">
            {icon ?? <ArrowUpRight className="size-4" aria-hidden />}
          </span>
          <span className="absolute -translate-x-5 translate-y-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0">
            {icon ?? <ArrowUpRight className="size-4" aria-hidden />}
          </span>
        </span>
      )}
    </>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  ...props
}: CommonProps & Omit<ComponentProps<typeof Link>, "children" | "className">) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <Inner icon={icon}>{children}</Inner>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  ...props
}: CommonProps & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
