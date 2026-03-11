import { COLORS } from '../components/ui/BaseComponents';

export const FIVE_CS = [
  {
    label: "Character",
    score: 62,
    weight: 0.2,
    color: COLORS.accentOrange,
    icon: "👤",
    factors: [
      { label: "Promoter Track Record", value: 55, note: "Director linked to 1 NPA entity" },
      { label: "Management Depth", value: 70, note: "3-member board, 2 industry veterans" },
      { label: "Credit Behavior", value: 72, note: "CIBIL Rank 4, regular repayment" },
      { label: "Regulatory Compliance", value: 50, note: "GST discrepancy flagged" },
    ],
    aiReason: "Promoter background is the primary concern — DIN linkage to a defaulted entity reduces confidence score. Management depth partially offsets this risk.",
  },
  {
    label: "Capacity",
    score: 71,
    weight: 0.25,
    color: COLORS.accentGold,
    icon: "⚙️",
    factors: [
      { label: "DSCR (1.31x)", value: 66, note: "Above minimum 1.25x threshold" },
      { label: "Revenue Trend", value: 75, note: "CAGR 6.1% over 4 years" },
      { label: "EBITDA Margin (16.9%)", value: 78, note: "Healthy for textile sector" },
      { label: "Cash Flow Ops", value: 65, note: "₹3.2Cr — adequate but thin" },
    ],
    aiReason: "Debt service capacity is adequate with DSCR of 1.31x. Revenue growth is positive but cotton price headwinds may compress EBITDA by 3–4% in FY26.",
  },
  {
    label: "Capital",
    score: 58,
    weight: 0.2,
    color: COLORS.accentRed,
    icon: "💰",
    factors: [
      { label: "Debt/Equity (1.8x)", value: 45, note: "Elevated — sector median 1.4x" },
      { label: "Net Worth", value: 62, note: "₹8.2Cr — moderate for loan size" },
      { label: "Promoter Contribution", value: 60, note: "30% skin-in-game proposed" },
      { label: "Reserve Buffers", value: 65, note: "6 weeks of operating cash" },
    ],
    aiReason: "Capital adequacy is the weakest pillar. D/E of 1.8x exceeds sector median. Recommend promoter contribution increase to 35% to improve this score.",
  },
  {
    label: "Collateral",
    score: 78,
    weight: 0.2,
    color: COLORS.accentGreen,
    icon: "🏭",
    factors: [
      { label: "Primary: Plant & Machinery", value: 80, note: "Valued ₹6.2Cr (2024 valuation)" },
      { label: "Secondary: FD Lien", value: 85, note: "₹50L FD offered as lien" },
      { label: "Coverage Ratio", value: 75, note: "138% — adequate" },
      { label: "Marketability", value: 70, note: "Moderate — specialized textile equipment" },
    ],
    aiReason: "Collateral coverage at 138% provides reasonable security. Plant & machinery marketability is moderate; recommend independent valuation and insurance verification.",
  },
  {
    label: "Conditions",
    score: 65,
    weight: 0.15,
    color: COLORS.accent,
    icon: "🌐",
    factors: [
      { label: "Sector Outlook", value: 58, note: "Textile sector: cautious — import pressure" },
      { label: "Customer Concentration", value: 62, note: "Top 3 buyers = 68% revenue" },
      { label: "Geographic Risk", value: 78, note: "Telangana cluster — infra advantage" },
      { label: "Macro Environment", value: 65, note: "Interest rate cycle peaking" },
    ],
    aiReason: "External conditions are mixed. High customer concentration creates revenue cliff risk. Sector faces input cost pressure from cotton price surge of 18% YoY.",
  },
];
