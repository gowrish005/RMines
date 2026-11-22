export type NavItem = { label: string; href: `#${string}` };

export const mainNav: NavItem[] = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Leadership", href: "#leadership" },
  { label: "Careers", href: "#careers" },
  { label: "Contact", href: "#contact" },
];

export const primaryCta = { label: "Discuss Your Hiring Needs", href: "#contact" } as const;
