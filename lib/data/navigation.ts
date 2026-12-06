/**
 * The site is laid out as a drawing set: twelve sheets, read in order.
 * `id` is the section anchor; `kind` is the drawing type shown on each sheet.
 */
export type Sheet = { id: string; title: string; kind: string };

export const sheets = [
  { id: "top", title: "Introduction", kind: "Cover" },
  { id: "about", title: "Origin", kind: "Site plan" },
  { id: "philosophy", title: "Principles", kind: "Section A–A" },
  { id: "services", title: "What we do", kind: "Details" },
  { id: "industries", title: "Industries", kind: "Key plan" },
  { id: "approach", title: "How we work", kind: "Sequence" },
  { id: "why-rmines", title: "Why RMines", kind: "Specification" },
  { id: "leadership", title: "Leadership", kind: "People" },
  { id: "values", title: "Core values", kind: "Foundations" },
  { id: "presence", title: "Presence", kind: "Location plan" },
  { id: "careers", title: "Careers", kind: "For candidates" },
  { id: "contact", title: "Contact", kind: "For employers" },
] as const satisfies Sheet[];

export type SheetId = (typeof sheets)[number]["id"];

export const sheetNo = (id: SheetId) => `S-${String(sheets.findIndex((s) => s.id === id) + 1).padStart(2, "0")}`;

/** Always-visible shortcuts for the two audiences' most common needs. */
export const quickNav = [
  { label: "What we do", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Careers", href: "#careers" },
] as const;

export const primaryCta = { label: "Discuss Your Hiring Needs", href: "#contact" } as const;
export const candidateCta = { label: "Submit your resume", href: "#careers" } as const;
