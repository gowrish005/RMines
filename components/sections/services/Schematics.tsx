import type { ReactNode } from "react";

/**
 * One line schematic per service, drawn from that service's own published
 * highlights so it can be read without decoding: durations for contract
 * staffing, levels for direct hire, an embedded team for RPO, and so on.
 * Decorative (aria-hidden): every label repeats text that is on the page.
 */
const Frame = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 240 120"
    aria-hidden
    className="h-auto w-full overflow-visible text-navy"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    fontFamily="var(--font-sans)"
  >
    {children}
  </svg>
);

const Label = ({ x, y, children, anchor = "start" }: { x: number; y: number; children: ReactNode; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fill="currentColor" stroke="none" fontSize={8.5} letterSpacing={0.6} className="uppercase">
    {children}
  </text>
);

const gold = "var(--color-gold)";

function ContractStaffing() {
  // Short, medium and long-term engagements on one time axis
  return (
    <Frame>
      <path d="M20 100H224" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${20 + i * 20} 100V${i % 5 === 0 ? 93 : 96}`} />
      ))}
      {[
        { w: 44, y: 30, t: "Short" },
        { w: 96, y: 52, t: "Medium" },
        { w: 160, y: 74, t: "Long-term" },
      ].map((b) => (
        <g key={b.t}>
          <rect x={20} y={b.y} width={b.w} height={11} fill="var(--color-gold-soft)" />
          <Label x={b.w + 26} y={b.y + 8.5}>
            {b.t}
          </Label>
        </g>
      ))}
      <Label x={20} y={116}>
        SLA
      </Label>
    </Frame>
  );
}

function DirectHire() {
  // Technical, managerial and leadership positions as levels of one structure
  return (
    <Frame>
      <path d="M10 106H230" />
      <rect x={40} y={78} width={160} height={28} fill="var(--color-gold-soft)" fillOpacity={0.5} />
      <rect x={70} y={50} width={100} height={28} fill="var(--color-gold-soft)" fillOpacity={0.75} />
      <rect x={95} y={22} width={50} height={28} fill="var(--color-gold-soft)" />
      <Label x={120} y={96} anchor="middle">Technical</Label>
      <Label x={120} y={68} anchor="middle">Managerial</Label>
      <Label x={152} y={40}>Leadership</Label>
      <path d="M120 22V8" stroke={gold} strokeWidth={1.6} />
      <circle cx={120} cy={8} r={2.5} fill={gold} stroke="none" />
    </Frame>
  );
}

function Rpo() {
  // An embedded recruitment team working inside the client's organisation, sourcing to onboarding
  return (
    <Frame>
      <rect x={14} y={14} width={212} height={92} strokeDasharray="4 4" />
      <Label x={20} y={28}>Your organisation</Label>
      <rect x={70} y={44} width={100} height={42} fill="var(--color-gold-soft)" />
      <Label x={120} y={69} anchor="middle">Embedded team</Label>
      <path d="M24 65H62M178 65H214" stroke={gold} strokeWidth={1.6} />
      <path d="M208 60l6 5-6 5" stroke={gold} strokeWidth={1.6} />
      <Label x={24} y={100}>Sourcing</Label>
      <Label x={216} y={100} anchor="end">Onboarding</Label>
    </Frame>
  );
}

function EmployerBranding() {
  // Attract, engage, retain: rings closing in on the organisation
  return (
    <Frame>
      {[52, 36, 20].map((r, i) => (
        <circle key={r} cx={78} cy={60} r={r} fill={i === 2 ? "var(--color-gold-soft)" : "none"} strokeDasharray={i === 0 ? "3 4" : undefined} />
      ))}
      <circle cx={78} cy={60} r={3} fill="currentColor" stroke="none" />
      {[
        { r: 52, a: -40, t: "Attract" },
        { r: 36, a: -8, t: "Engage" },
        { r: 20, a: 30, t: "Retain" },
      ].map((l) => {
        // Leader from a point on the ring out to the label
        const x = 78 + l.r * Math.cos((l.a * Math.PI) / 180);
        const y = 60 + l.r * Math.sin((l.a * Math.PI) / 180);
        return (
          <g key={l.t}>
            <circle cx={x} cy={y} r={1.8} fill="currentColor" stroke="none" />
            <path d={`M${x} ${y}H150`} strokeOpacity={0.45} />
            <Label x={156} y={y + 3}>
              {l.t}
            </Label>
          </g>
        );
      })}
    </Frame>
  );
}

function ExecutiveSearch() {
  // Many candidates; one found through the lens, confidentially
  const dots = Array.from({ length: 36 }, (_, i) => ({ x: 18 + (i % 9) * 15, y: 22 + Math.floor(i / 9) * 22 }));
  return (
    <Frame>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={2} fill="currentColor" stroke="none" opacity={i === 22 ? 0 : 0.35} />
      ))}
      <circle cx={78} cy={66} r={14} />
      <circle cx={78} cy={66} r={3.2} fill={gold} stroke="none" />
      <path d="M88 76l14 14" strokeWidth={3} />
      <path d="M92 66H170" strokeOpacity={0.4} />
      <Label x={176} y={64}>Senior</Label>
      <Label x={176} y={76}>& niche</Label>
      <Label x={176} y={104}>Confidential</Label>
    </Frame>
  );
}

function HrConsulting() {
  // Four advisory areas on one plan
  const cells = ["Workforce", "Payroll", "Policy", "Compliance"];
  return (
    <Frame>
      <rect x={30} y={10} width={180} height={100} />
      <path d="M120 10V110M30 60H210" />
      {cells.map((c, i) => (
        <Label key={c} x={i % 2 ? 165 : 75} y={i < 2 ? 39 : 89} anchor="middle">
          {c}
        </Label>
      ))}
      <circle cx={120} cy={60} r={6} fill="var(--color-gold-soft)" stroke={gold} />
    </Frame>
  );
}

export const schematics: Record<string, () => ReactNode> = {
  "contract-staffing": ContractStaffing,
  "direct-hire": DirectHire,
  rpo: Rpo,
  "employer-branding": EmployerBranding,
  "executive-search": ExecutiveSearch,
  "hr-consulting": HrConsulting,
};
