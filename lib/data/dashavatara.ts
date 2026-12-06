/**
 * Reference data for the Dashavatara presentation of the core values, keyed by
 * core value id (see values.ts, which holds the company's own wording).
 *
 * `deva` and `iast` are the avatar's name. `emblem` names the traditional
 * attribute each medallion draws. `philosophy`, `practice` and `takeaway` are
 * this website's own interpretation — they are not attributed to any scripture.
 * needsConfirmation: Devanagari spellings listed in CLIENT-CONFIRMATION.md §6.
 *
 * Note on Buddha: the tenth avatar in some Vaishnava Puranic lists is the
 * Buddha; this is a traditional inclusion in certain lineages, not a universal
 * one. The interpretation here is philosophical, not theological.
 */
export type Avatara = {
  deva: string;
  iast: string;
  emblem: string;
  philosophy: string;
  practice: string;
  takeaway: string;
};

export const dashavatara: Record<string, Avatara> = {
  matsya: {
    deva: "मत्स्य",
    iast: "Matsya",
    emblem: "The fish",
    philosophy:
      "In an age when the Vedas were submerged in primordial waters, the fish Matsya guided Manu's vessel safely through the flood, preserving what mattered most before the world could see the danger. Matsya perceives what lies hidden beneath the surface and moves toward it with purpose. This is the avatar of foresight — the capacity to identify what is worth preserving before others have recognised its value.",
    practice:
      "We read a candidate's potential before the market has named it. Talent Vision means looking beneath the surface of a résumé — noticing capability that has not yet found its arena, and understanding what an organisation needs before the gap becomes a crisis.",
    takeaway: "See the talent no one else has found yet.",
  },
  kurma: {
    deva: "कूर्म",
    iast: "Kūrma",
    emblem: "The tortoise",
    philosophy:
      "When the gods and asuras undertook the churning of the cosmic ocean, they needed something immovable at the centre. Kurma descended and became the foundation beneath the great mountain Mandara, bearing the weight of the entire cosmic effort on his back. When the enterprise demands everything, the ability to remain completely steady is itself the most powerful contribution.",
    practice:
      "In cycles of rapid growth, restructuring or uncertainty, our clients and candidates need a partner who stays constant. We do not adjust our standards to match market turbulence. Stability at RMines is not passivity — it is the deliberate choice to be the fixed point everything else can depend on.",
    takeaway: "Be the foundation when everything else moves.",
  },
  varaha: {
    deva: "वराह",
    iast: "Varāha",
    emblem: "The earth, raised on the tusk",
    philosophy:
      "When the earth was submerged beneath the primordial ocean, Varaha plunged to its depths, raised the earth on a single tusk and restored it to its place. This was not a measured effort — it was total commitment to a problem until it was completely resolved. Varaha does not send help; Varaha goes. True ownership means being present in the problem until it is solved.",
    practice:
      "When we accept a brief, we own it completely. We do not stop at effort or retreat at obstacles. We hold the problem as our own until it is resolved. Ownership at RMines means no exit before the solution — accountability without conditions and without excuses.",
    takeaway: "Dive in. Hold the problem. Surface with the answer.",
  },
  narasimha: {
    deva: "नरसिंह",
    iast: "Narasiṃha",
    emblem: "The pillar",
    philosophy:
      "Narasimha emerged from a stone pillar at a threshold moment — neither human nor animal, neither inside nor outside, at the precise boundary between day and night. No existing protection could apply; no condition had been met. The avatar teaches that integrity is not situational: it does not wait for favourable conditions and cannot be neutralised by clever arguments. It simply acts when action is right.",
    practice:
      "We do not bend our standards to close a brief faster. When a client asks us to omit unfavourable information or a candidate asks for a more favourable account than the facts allow, we decline. Integrity does not negotiate with circumstance — and that consistency is precisely what makes us trustworthy.",
    takeaway: "What is right does not wait for the right conditions.",
  },
  vamana: {
    deva: "वामन",
    iast: "Vāmana",
    emblem: "The three strides",
    philosophy:
      "Vamana appeared as a small brahmin boy before the generous king Mahabali, requesting only three paces of land. With two steps he encompassed the entire universe; with the third, he placed his foot on Mahabali's head. The smallest form concealed the greatest reach. Humility in this tradition is not an absence of capability — it is the posture that makes unlimited growth possible.",
    practice:
      "We do not let early success set our ceiling. Every brief is an opportunity to understand an industry, a person or a problem more deeply than before. The recruiter who believes they have seen everything has stopped growing. Humility keeps us genuinely curious — and genuine curiosity is what makes us better.",
    takeaway: "Stay modest in posture. Grow without a ceiling.",
  },
  parashurama: {
    deva: "परशुराम",
    iast: "Paraśurāma",
    emblem: "The axe",
    philosophy:
      "Parashurama is the avatar of relentless precision. His axe is an instrument of exactness: it removes what must be removed and nothing more. Excellence in this tradition is not a single achievement; it is a practice maintained over time and across repetition. The standard is set once, held completely, and applied again.",
    practice:
      "Consistent, high-quality delivery requires more discipline than talent. We set clear expectations and meet them every time — without exception and without shortcuts. The standard we bring to one client becomes the standard we bring to the next. Excellence compounds, and so does its absence. We choose to compound excellence.",
    takeaway: "Set the standard. Hold it. Repeat without exception.",
  },
  rama: {
    deva: "राम",
    iast: "Rāma",
    emblem: "The bow",
    philosophy:
      "The Ramayana is in one sense a long study in what it costs to keep your word. Rama honoured his commitments through years of exile, separation and war — not because conditions were favourable but because his word was given. Trust is not built through capability alone. It is built through consistency across difficult moments, specifically the moments when breaking the commitment would have been easier.",
    practice:
      "Our word is our contract. When we commit to a client's timeline, we keep it. When we tell a candidate what the process will involve, we mean it. Trust at RMines is not a value stated in a document — it is the accumulated record of commitments kept, particularly the ones it was inconvenient to keep.",
    takeaway: "Every promise kept is trust compounded.",
  },
  krishna: {
    deva: "कृष्ण",
    iast: "Kṛṣṇa",
    emblem: "The flute",
    philosophy:
      "On the battlefield of Kurukshetra, surrounded by grief and paralysis, Krishna did not counsel action alone — he taught the nature of action itself. The Bhagavad Gita is a discourse on how to act wisely: with clarity about one's role, without clinging to outcome, with full understanding of what is actually in play. Wisdom in this tradition is not accumulated knowledge; it is the capacity to see clearly and act accordingly.",
    practice:
      "Good recruitment is not fast — it is wise. We study the dynamics of an organisation, understand what a team actually needs, and find the candidate who fits the system, not just the job description. Strategic thinking means looking further than the immediate brief. Win-win outcomes do not happen by accident; they are the product of careful seeing.",
    takeaway: "Act with clarity. Outcomes will follow.",
  },
  buddha: {
    deva: "बुद्ध",
    iast: "Buddha",
    emblem: "The Bodhi leaf",
    philosophy:
      "In the Vaishnava tradition, the Buddha avatar is associated with ahiṃsā — non-violence — and with a fundamental shift of attention: from outcome to the being present before you. The philosophical contribution is a kind of radical seeing: noticing the actual condition of the person in front of you rather than the category they represent. Compassion begins with that act of attention, before any action follows.",
    practice:
      "Behind every CV is a person with a career, a family and a future they are trying to build. We treat the well-being of candidates and consultants as a genuine concern, not a process variable. Listening carefully — without rushing toward a conclusion — is the first and most necessary act of professional care.",
    takeaway: "Every person who comes to us deserves to be truly heard.",
  },
  kalki: {
    deva: "कल्कि",
    iast: "Kalki",
    emblem: "The sword",
    philosophy:
      "Kalki has not yet arrived. The tenth avatar is a promise: the force that will end the current age and begin the next cycle of time. Transformation in this tradition is not a disruption — it is the completion of one cycle and the beginning of another. The courage it asks for is the courage to trust that an ending contains a beginning, and to move forward rather than hold on.",
    practice:
      "Industries change, hiring models evolve, and the capabilities that mattered five years ago are not always what matters now. We help clients and candidates navigate these transitions — not by resisting change but by understanding it, positioning people where the next cycle will find them ready.",
    takeaway: "Transformation is not an ending. It is the first step of the next beginning.",
  },
};

export const devanagariDigits = ["१", "२", "३", "४", "५", "६", "७", "८", "९", "१०"];

export const dashavataraTitle = { deva: "दशावतार", iast: "Daśāvatāra", gloss: "Ten avatars · ten values" };
