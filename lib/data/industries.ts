export type Industry = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for art-directed cropping */
  focus?: string;
};

export const industries: Industry[] = [
  {
    id: "construction-metro",
    name: "Construction & Metro",
    description:
      "Engineering, execution and site leadership talent for high-rise, metro and urban transit projects.",
    image: "/images/industries/construction-metro.jpg",
    imageAlt: "Tower cranes above high-rise buildings under construction",
    focus: "60% 50%",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    description:
      "Professionals across planning, sales, CRM, contracts and project delivery for developers.",
    image: "/images/industries/real-estate.jpg",
    imageAlt: "Modern residential apartment building against a clear sky",
    focus: "50% 40%",
  },
  {
    id: "pmc-facility",
    name: "PMC & Facility Management",
    description:
      "Project management consultants, QA/QC, safety and facility operations specialists.",
    image: "/images/industries/pmc-facility.jpg",
    imageAlt: "Project team in high-visibility vests reviewing a large construction site",
    focus: "50% 70%",
  },
  {
    id: "architecture-interiors",
    name: "Architecture & Interiors",
    description:
      "Design, planning, BIM and fit-out talent for architecture and interior design practices.",
    image: "/images/industries/architecture-interiors.jpg",
    imageAlt: "A bright, contemporary interior living space with designer furniture",
    focus: "50% 60%",
  },
  {
    id: "construction-infrastructure",
    name: "Construction & Infrastructure",
    description:
      "Civil, structural and plant professionals for roads, earthworks and large infrastructure.",
    image: "/images/industries/construction-infrastructure.jpg",
    imageAlt: "Aerial view of excavators working on a large earthworks project",
    focus: "50% 50%",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    description:
      "Production, quality, maintenance and engineering talent for building materials and manufacturing.",
    image: "/images/industries/manufacturing.jpg",
    imageAlt: "An engineer working with equipment in a manufacturing facility",
    focus: "65% 50%",
  },
];
