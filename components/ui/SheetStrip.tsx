import { sheetNo, sheets, type SheetId } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";

/**
 * The strip along the top of every sheet: sheet number and title on the left,
 * drawing type on the right, over a scale-bar rule. It is how a visitor knows
 * where they are in the set.
 */
export function SheetStrip({ id, dark, className }: { id: SheetId; dark?: boolean; className?: string }) {
  const sheet = sheets.find((s) => s.id === id)!;
  return (
    <div className={cn("relative flex items-end justify-between gap-4 pb-4", dark ? "text-white/60" : "text-muted", className)}>
      <p className="annot">
        <span className={dark ? "text-gold" : "text-green-deep"}>{sheetNo(id)}</span>
        <span aria-hidden> / {sheets.length}</span>
        <span className="sr-only"> of {sheets.length}</span> · {sheet.title}
      </p>
      <p aria-hidden className="annot max-sm:hidden">
        {sheet.kind}
      </p>
      <span aria-hidden className={cn("ruler absolute inset-x-0 bottom-0 h-2.5", dark ? "text-white/25" : "text-navy/25")} />
    </div>
  );
}

/** Two-line display heading; the second line carries the accent colour. */
export function SheetTitle({
  id,
  lines,
  dark,
  as: Tag = "h2",
  className,
}: {
  id?: string;
  lines: readonly string[];
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Tag id={id} className={cn("display-lg", dark ? "text-white" : "text-navy-deep", className)}>
      {lines.map((line, i) => (
        <span key={line} className={cn("block", i === lines.length - 1 && i > 0 && (dark ? "text-gold" : "text-green-deep"))}>
          {line}
        </span>
      ))}
    </Tag>
  );
}
