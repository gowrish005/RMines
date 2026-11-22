/**
 * The ten Dashavatara-inspired corporate values, as published in the
 * RMines company profile ("Core Values" page). Descriptions are the
 * profile's own wording, lightly copy-edited.
 */
export type CoreValue = {
  id: string;
  avatar: string;
  value: string;
  statement: string;
};

export const valuesIntro =
  "At RMines, we follow the timeless wisdom of Dashavatara in everything we do — to Attract, Engage, Develop & Inspire people.";

export const coreValues: CoreValue[] = [
  { id: "matsya", avatar: "Matsya", value: "Talent Vision", statement: "We attract talent with foresight." },
  { id: "kurma", avatar: "Kurma", value: "Stability", statement: "We stand by our clients and our team, always." },
  { id: "varaha", avatar: "Varaha", value: "Ownership", statement: "We own it. We solve it." },
  { id: "narasimha", avatar: "Narasimha", value: "Integrity", statement: "We do what is right, always." },
  { id: "vamana", avatar: "Vamana", value: "Humility & Growth", statement: "Stay humble. Learn, grow and create impact." },
  { id: "parashurama", avatar: "Parashurama", value: "Discipline & Excellence", statement: "We set high standards. We deliver." },
  { id: "rama", avatar: "Rama", value: "Trust", statement: "We build trust. We keep our commitments." },
  { id: "krishna", avatar: "Krishna", value: "Wisdom", statement: "Strategic thinking that creates win-win outcomes." },
  { id: "buddha", avatar: "Buddha", value: "Compassion & Well-being", statement: "We listen. We care deeply." },
  { id: "kalki", avatar: "Kalki", value: "Transformation", statement: "We embrace change." },
];
