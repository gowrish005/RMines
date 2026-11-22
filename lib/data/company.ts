/**
 * Central company configuration.
 *
 * Source of truth: "RMines Services Private Limited — Company Profile" (PDF).
 * Anything marked `needsConfirmation` is either inconsistent across the profile
 * or not stated in it. See CLIENT-CONFIRMATION.md before launch.
 */

export const company = {
  legalName: "RMines Services Private Limited",
  shortName: "RMines",
  established: 2016,
  headquarters: "Bangalore, India",
  city: "Bangalore",
  tagline: "People Powering Progress",
  logoTagline: "Delivering Rich Resources",
  supportingLine: "Building the Right Talent for a Stronger Tomorrow.",
  siteUrl: "https://www.rmines.com",
  websiteLabel: "www.rmines.com",

  phone: {
    display: "+91 99452 59466",
    e164: "+919945259466",
  },

  /** Client to confirm this number is active on WhatsApp before launch. */
  whatsapp: {
    enabled: true,
    number: "919945259466",
    defaultMessage:
      "Hello RMines, I would like to discuss our hiring requirements.",
    needsConfirmation: true,
  },

  /** No email address is published in the company profile. Add once verified. */
  email: null as string | null,

  /** Social profiles — only add verified URLs. Rendered only when non-null. */
  social: {
    linkedin: null as string | null,
  },

  /**
   * The profile (closing page) states RMines "responds within 24 hours".
   * Kept configurable as it is a service commitment.
   */
  responseCommitment: {
    enabled: true,
    text: "We aim to respond to every business enquiry within 24 hours.",
    needsConfirmation: true,
  },

  mission:
    "Delivering quality, industry-focused talent solutions that drive business success, empower careers and create lasting value.",
  vision:
    "To be a trusted global talent partner, inspired by the timeless principles of Sanatan Dharma — connecting exceptional talent with progressive organizations and nurturing high-performing teams through integrity, excellence, purpose and Seva for sustainable growth.",
} as const;

export type Stat = {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  /** Use Indian digit grouping (1,15,000) */
  locale?: "en-IN" | "en-US";
  /** Count-up animation (disable for years) */
  animate?: boolean;
  /** Only stats with `publish: true` are rendered. */
  publish: boolean;
  note?: string;
};

/**
 * Business statistics.
 * - Client count is inconsistent in the profile (40+ in text, 80+ in artwork),
 *   so it is withheld until the client confirms the correct figure.
 * - Team size appears as "15+ Talent Acquisition Specialists" (About page)
 *   and "10+ Team Size" (cover). The brief specifies 15+; confirm.
 * - "15+ years of experience" on the cover refers to leadership experience,
 *   not company operating history (est. 2016), so it is not used as a company stat.
 */
export const stats: Stat[] = [
  {
    id: "established",
    value: 2016,
    suffix: "",
    label: "Year established in Bangalore",
    locale: "en-US",
    animate: false,
    publish: true,
  },
  {
    id: "specialists",
    value: 15,
    suffix: "+",
    label: "Talent acquisition specialists",
    publish: true,
    note: "Cover artwork says 10+ team size — confirm.",
  },
  {
    id: "placed",
    value: 3000,
    suffix: "+",
    label: "Candidates placed",
    locale: "en-IN",
    publish: true,
  },
  {
    id: "database",
    value: 115000,
    suffix: "+",
    label: "Candidates in our in-house database",
    locale: "en-IN",
    publish: true,
  },
  {
    id: "clients",
    value: 80,
    suffix: "+",
    label: "Clients served",
    publish: false,
    note: "Profile states both 40+ and 80+. Withheld until confirmed.",
  },
];

export const presence = [
  {
    id: "india",
    name: "India",
    detail: "Headquarters in Bangalore · Pan-India hiring",
    isHq: true,
    // lon/lat used to position markers on the map
    lon: 77.59,
    lat: 12.97,
    markerLabel: "Bangalore",
  },
  {
    id: "dubai",
    name: "Dubai",
    detail: "International business presence",
    isHq: false,
    lon: 55.27,
    lat: 25.2,
    markerLabel: "Dubai",
  },
  {
    id: "kuwait",
    name: "Kuwait",
    detail: "International business presence",
    isHq: false,
    lon: 47.98,
    lat: 29.37,
    markerLabel: "Kuwait",
  },
  {
    id: "japan",
    name: "Japan",
    detail: "International business presence",
    isHq: false,
    lon: 138.25,
    lat: 36.2,
    markerLabel: "Japan",
  },
] as const;

export const functionalExpertise = [
  "Design & Planning",
  "Contracts & Procurement",
  "Project Execution",
  "Operations & Maintenance",
  "Safety & Quality",
];

export const businessFunctions = [
  "HR",
  "Finance & Accounts",
  "Company Secretarial",
  "Sales & Marketing",
  "Digital Marketing",
  "Administration",
];

export const leadership = [
  {
    id: "ramya-rajesh",
    name: "Ramya Rajesh",
    role: "Founder & Director",
    image: "/images/leadership/ramya-rajesh.jpg",
    imageAlt: "Portrait of Ramya Rajesh, Founder and Director of RMines",
    bio: "A passionate HR and Talent Acquisition leader with deep expertise in identifying exceptional professionals, building high-performing teams, and creating talent strategies aligned with business growth.",
    focus: ["Talent acquisition", "Team building", "Talent strategy"],
  },
  {
    id: "rajesh-ramanna",
    name: "Rajesh Ramanna",
    role: "Co-founder",
    image: "/images/leadership/rajesh-ramanna.jpg",
    imageAlt: "Portrait of Rajesh Ramanna, Co-founder of RMines",
    bio: "A growth-focused business professional with over 15 years of experience in sales, marketing, and business development, passionate about building relationships, creating opportunities, expanding markets, and turning business potential into measurable results.",
    focus: ["Business development", "Sales & marketing", "Market expansion"],
  },
] as const;

export const whyRMines = [
  {
    title: "Industry-focused expertise",
    body: "We specialise in construction, real estate, infrastructure, interiors, PMC and manufacturing — so we speak your project language from the first call.",
  },
  {
    title: "Dedicated specialists",
    body: "A committed team of talent acquisition specialists works on your mandates, giving you a consistent point of contact.",
  },
  {
    title: "Technical hiring knowledge",
    body: "From design and planning to execution, procurement, O&M and safety, we understand the roles we recruit for.",
  },
  {
    title: "End-to-end support",
    body: "Requirement mapping, sourcing, screening, interview coordination and onboarding — handled as one continuous process.",
  },
  {
    title: "Quality over volume",
    body: "We present shortlists that are evaluated against your technical and cultural requirements, not just keyword matches.",
  },
  {
    title: "Long-term partnerships",
    body: "We invest in understanding your organisation so each hire strengthens the next.",
  },
  {
    title: "Domestic & international reach",
    body: "Hiring across India with business presence in Dubai, Kuwait and Japan.",
  },
];

export const approach = [
  {
    step: "Understand",
    body: "We understand your organisation's requirements, culture and expectations before we begin the search.",
  },
  {
    step: "Identify",
    body: "We identify relevant professionals through targeted sourcing and our in-house candidate network.",
  },
  {
    step: "Evaluate",
    body: "We evaluate candidates against professional, technical and organisational requirements.",
  },
  {
    step: "Connect",
    body: "We facilitate successful hiring — and stay invested in lasting partnerships.",
  },
];

export function whatsappLink(message: string = company.whatsapp.defaultMessage) {
  return `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${company.phone.e164}`;
