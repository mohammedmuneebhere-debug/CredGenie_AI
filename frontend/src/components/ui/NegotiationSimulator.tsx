import { useState } from 'react';
import { COLORS } from './BaseComponents';

export const NegotiationSimulator = () => {
  const [loanAmt, setLoanAmt] = useState(4.5);
  const [promoterContrib, setPromoterContrib] = useState(30);
  const [tenure, setTenure] = useState(36);
  const [collateralCoverage, setCollateralCoverage] = useState(138);

  const computedRate = () => {
    let rate = 14.5;
    if (promoterContrib >= 35) rate -= 0.5;
    if (collateralCoverage >= 150) rate -= 0.5;
    if (loanAmt <= 3.75) rate -= 0.25;
    if (tenure <= 24) rate -= 0.25;
    return Math.max(11.5, Math.min(16, rate)).toFixed(2);
  };
  const emi = () => {
    const r = parseFloat(computedRate()) / 100 / 12;
    const n = tenure;
    const p = loanAmt * 10000000;
    return ((p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) / 100000).toFixed(2);
  };
  const approvalProb = () => {
    let prob = 67;
    if (promoterContrib >= 35) prob += 10;
    if (collateralCoverage >= 150) prob += 8;
    if (loanAmt <= 3.75) prob += 5;
    return Math.min(95, prob);
  };

  const SliderInput = ({ label, value, min, max, step, onChange, unit, highlight }: any) => (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12, color: COLORS.muted }}>{label}</span>
        <span style={{ fontSize: 13, color: highlight ? COLORS.accentGold : COLORS.text, fontWeight: 700 }}>
          {unit === "₹" ? `₹${value}Cr` : unit === "%" ? `${value}%` : `${value} mo`}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: COLORS.accent }} />
    </div>
  );

  const prob = approvalProb();
  const probColor = prob >= 80 ? COLORS.accentGreen : prob >= 65 ? COLORS.accentGold : COLORS.accentRed;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase" }}>Adjust Parameters</div>
        <SliderInput label="Loan Amount" value={loanAmt} min={2} max={6} step={0.25} onChange={setLoanAmt} unit="₹" />
        <SliderInput label="Promoter Contribution" value={promoterContrib} min={15} max={50} step={5} onChange={setPromoterContrib} unit="%" highlight={promoterContrib >= 35} />
        <SliderInput label="Loan Tenure" value={tenure} min={12} max={60} step={6} onChange={setTenure} />
        <SliderInput label="Collateral Coverage" value={collateralCoverage} min={100} max={200} step={5} onChange={setCollateralCoverage} unit="%" highlight={collateralCoverage >= 150} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          { label: "Suggested Interest Rate", value: `${computedRate()}% p.a.`, color: COLORS.accentGold },
          { label: "Monthly EMI", value: `₹${emi()}L`, color: COLORS.accent },
          { label: "Approval Probability", value: `${prob}%`, color: probColor },
        ].map(item => (
          <div key={item.label} style={{
            background: "#0D1017", border: "1px solid #1E2330",
            borderRadius: 10, padding: 16,
          }}>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6 }}>{item.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: item.color, fontFamily: "monospace" }}>{item.value}</div>
          </div>
        ))}
        <div style={{ background: "#0D1017", border: "1px solid #1E2330", borderRadius: 10, padding: 14, marginTop: 4 }}>
          <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8 }}>AI Negotiation Tip</div>
          <div style={{ fontSize: 12, color: COLORS.text, lineHeight: 1.6 }}>
            {promoterContrib < 35 ? "↑ Increase promoter contribution to ≥35% — reduces rate by 50bps and boosts approval by 10%." :
              collateralCoverage < 150 ? "↑ Raise collateral coverage to ≥150% for best rate tier." :
                "✓ Optimal parameters achieved. Recommend submitting at current terms."}
          </div>
        </div>
      </div>
    </div>
  );
};
