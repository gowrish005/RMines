/**
 * Narrative copy for the drawing-set site: the cover, origin, principles and
 * foundations sheets, plus section introductions.
 *
 * Built only from confirmed profile facts and copy already approved for the
 * site. Lines marked "narration" frame the story and make no company claim.
 * Items awaiting sign-off are flagged and listed in CLIENT-CONFIRMATION.md.
 */
import { approach, company, leadership, presence, stats, whyRMines } from "./company";
import { coreValues } from "./values";
import { candidateCta, primaryCta } from "./navigation";

const value = (id: string) => coreValues.find((v) => v.id === id)!;
const why = (title: string) => whyRMines.find((w) => w.title === title)!.body;
const stage = (step: string) => approach.find((a) => a.step === step)!.body;
const hq = presence.find((p) => p.isHq)!;
const [founder, cofounder] = leadership;

export const published = stats.filter((s) => s.publish && s.id !== "established");

export const cover = {
  eyebrow: company.legalName,
  title: ["Great businesses are built by", "the right people."],
  intro:
    "We connect ambitious organizations with exceptional talent through specialized recruitment, executive search, and workforce solutions.",
  routes: [
    {
      audience: "For employers",
      title: "Let’s build your team",
      body: "Contract staffing, direct hire, recruitment process outsourcing, executive search, employer branding and HR consulting.",
      cta: primaryCta,
      more: { label: "See what we do", href: "#services" },
    },
    {
      audience: "For candidates",
      title: "Find your next role",
      body: "Share your profile once — our specialists match it to relevant mandates.",
      cta: candidateCta,
    },
  ],
  facts: [
    { label: "Established", value: String(company.established) },
    { label: "Headquarters", value: `${company.city}, India` },
    { label: "Presence", value: presence.map((p) => p.name).join(" · ") },
  ],
  figure: { src: "/images/team/rmines-team-1.jpg", alt: "Members of the RMines talent acquisition team", caption: "Fig. 1 · The RMines team" },
};

export const origin = {
  // narration
  title: ["Rooted in", `${company.city}`, `since ${company.established}.`],
  body: "Since 2016, RMines has been helping organizations build stronger teams through specialized recruitment and workforce solutions. Combining industry understanding with a people-first approach, we connect the right professionals with the right opportunities.",
  mission: company.mission,
  place: company.city,
  coordinates: `${hq.lat}° N · ${hq.lon}° E`,
  planLabel: "Illustrative contours · not to scale",
  /** An engineering drawing's title block, holding only facts on record. */
  titleBlock: {
    heading: "Title block",
    rows: [
      { label: "Project", value: company.legalName },
      { label: "Established", value: String(company.established) },
      { label: "Location", value: `${company.city}, Karnataka` },
      { label: founder.role, value: founder.name },
      { label: cofounder.role, value: cofounder.name },
      { label: "Scale", value: "NTS" },
    ],
    footer: company.tagline,
  },
};

export type Stratum = {
  principle: string;
  statement: string;
  detail: string;
  source: string;
  /** Drawing only: hatch convention and relative thickness of the layer. */
  hatch: "bedding" | "cross" | "diagonal" | "stipple";
  depth: number;
};

export const principles = {
  title: "What our work rests on",
  // Paraphrases the vision's own wording: "nurturing high-performing teams through integrity, excellence, purpose and Seva".
  intro: "Our vision names four principles. Each layer of this section sits beside a line we already use to describe our work.",
  borehole: "BH-01",
  /** needsConfirmation: the pairings are editorial; every line is existing approved copy. */
  layers: [
    { principle: "Integrity", statement: value("narasimha").statement, detail: why("Quality over volume"), source: `Core value · ${value("narasimha").value}`, hatch: "bedding", depth: 1.15 },
    { principle: "Excellence", statement: value("parashurama").statement, detail: stage("Evaluate"), source: `Core value · ${value("parashurama").value}`, hatch: "cross", depth: 0.9 },
    { principle: "Purpose", statement: company.mission, detail: why("Long-term partnerships"), source: "Our mission", hatch: "diagonal", depth: 1.25 },
    { principle: "Seva", statement: value("buddha").statement, detail: why("End-to-end support"), source: `Core value · ${value("buddha").value}`, hatch: "stipple", depth: 1 },
  ] satisfies Stratum[],
  foundation: { label: "Foundations", text: "Beneath all four: the ten core values", href: "#values" },
};

export const foundations = {
  trayLabel: "Core tray · ten samples",
  /**
   * needsConfirmation: avatāra is commonly glossed as "descent" (Sanskrit ava-
   * "down" + tṛ "to cross"; cited on Wikipedia "Avatar" to Sheth 2002, p. 98).
   * Off until the client approves showing a Sanskrit gloss.
   */
  gloss: { publish: false, text: "Avatāra is often translated as “descent”." },
  /** The full vision names Sanatan Dharma and is withheld until the client approves showing it. */
  vision: { publish: false, text: company.vision },
  footnote: "People First · Growth Mindset · Trusted Partnerships · Positive Impact",
};

export const intros = {
  services: {
    title: ["Talent solutions that move", "businesses forward."],
    body: "Six focused capabilities — from a single specialist hire to a fully embedded recruitment function.",
  },
  industries: {
    title: ["Deep industry understanding.", "Better hiring outcomes."],
    body: "We focus where we know the work — the built environment and the industries that power it.",
  },
  approach: {
    title: ["From understanding needs", "to building teams."],
    body: "A clear, four-stage process that keeps every mandate focused on fit — for the role, the team and the organisation.",
  },
  why: {
    title: ["More than recruitment.", "A strategic talent partnership."],
    body: "Hiring well in specialised industries takes more than a database. It takes people who understand the work, the market and your organisation.",
  },
  leadership: {
    title: ["Leadership that understands", "people and business."],
    team: "A Bangalore-based team of talent acquisition specialists — focused, hands-on and invested in every mandate.",
  },
  values: { title: ["Guided by principles.", "Driven by purpose."] },
  presence: {
    title: ["Local understanding.", "Global reach."],
    body: "Headquartered in Bangalore, with hiring reach across India and business presence in the Gulf and Japan.",
    note: "Map shows the markets where RMines has business presence.",
  },
  careers: {
    title: ["Your next opportunity", "starts here."],
    body: "We believe in connecting exceptional people with opportunities that help them grow, contribute, and build meaningful careers.",
    points: [
      "Share your profile once — our specialists match it to relevant mandates.",
      "Opportunities across construction, real estate, infrastructure, interiors, PMC and manufacturing.",
      "Roles in India and in our international markets.",
    ],
  },
  contact: {
    title: ["Let’s build the talent behind", "your next success."],
    body: "Whether you need one specialist or an entire team, RMines brings the expertise and commitment to help your organization move forward.",
  },
};
