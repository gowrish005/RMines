import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Official RMines logo, extracted from the company profile artwork.
 * TODO(client): replace /images/brand/rmines-logo.png with the vector (SVG) master.
 */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="#top"
      onClick={onClick}
      aria-label="RMines — back to top"
      className={cn("relative block shrink-0", className)}
    >
      <Image
        src="/images/brand/rmines-logo.png"
        alt="RMines — Delivering Rich Resources"
        width={684}
        height={284}
        preload
        sizes="200px"
        className="h-full w-auto"
      />
    </Link>
  );
}
