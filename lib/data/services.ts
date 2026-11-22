export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    id: "contract-staffing",
    title: "Contract Staffing",
    short: "Flexible workforce, fully managed.",
    description:
      "Flexible short-term, medium-term and long-term workforce solutions with compliance management and SLA-driven delivery.",
    highlights: ["Short, medium & long-term", "Compliance managed", "SLA-driven delivery"],
    image: "/images/services/contract-staffing.jpg",
    imageAlt: "Construction professionals in safety gear working on a site",
  },
  {
    id: "direct-hire",
    title: "Direct Hire",
    short: "Permanent hires that stay and grow.",
    description:
      "End-to-end permanent recruitment for technical, managerial and leadership positions across key sectors.",
    highlights: ["Technical roles", "Managerial roles", "Leadership roles"],
    image: "/images/services/direct-hire.jpg",
    imageAlt: "A team discussing plans around a whiteboard",
  },
  {
    id: "rpo",
    title: "Recruitment Process Outsourcing",
    short: "Your recruitment function, embedded.",
    description:
      "Comprehensive recruitment outsourcing — from candidate sourcing to onboarding — delivered through embedded recruitment teams.",
    highlights: ["Sourcing to onboarding", "Embedded team models", "Scalable capacity"],
    image: "/images/services/rpo.jpg",
    imageAlt: "Professionals in a conference room during a planning session",
  },
  {
    id: "employer-branding",
    title: "Employer Branding",
    short: "Become the employer talent chooses.",
    description:
      "Building employer brands that attract, engage and retain exceptional talent.",
    highlights: ["Attract", "Engage", "Retain"],
    image: "/images/services/employer-branding.jpg",
    imageAlt: "A speaker presenting to an engaged team in a modern office",
  },
  {
    id: "executive-search",
    title: "Executive Search",
    short: "Discreet search for decisive roles.",
    description:
      "Confidential recruitment mandates for senior, niche and leadership-level positions across sectors.",
    highlights: ["Confidential mandates", "Senior & niche roles", "Leadership hiring"],
    image: "/images/services/executive-search.jpg",
    imageAlt: "An executive in a tailored suit buttoning his jacket",
  },
  {
    id: "hr-consulting",
    title: "HR Consulting & Advisory",
    short: "Strategic HR, practically applied.",
    description:
      "Strategic HR guidance across workforce planning, payroll management, policy design and compliance frameworks.",
    highlights: ["Workforce planning", "Payroll & policy", "Compliance frameworks"],
    image: "/images/services/hr-consulting.jpg",
    imageAlt: "Colleagues collaborating around a table with laptops",
  },
];
