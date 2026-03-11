import { useState, useEffect } from 'react';
import { COLORS } from './BaseComponents';

export const ScoreDial = ({ score }: { score: number }) => {
  const [animScore, setAnimScore] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = () => {
      start += 1.5;
      if (start < score) { setAnimScore(Math.floor(start)); requestAnimationFrame(step); }
      else setAnimScore(score);
    };
    const t = setTimeout(() => requestAnimationFrame(step), 400);
    return () => clearTimeout(t);
  }, [score]);

  const r = 80, cx = 100, cy = 100;
  const circumference = 2 * Math.PI * r;
  const angle = (animScore / 100) * 0.75; // 270 degree arc
  const dashOffset = circumference * (1 - angle);
  const scoreColor = score >= 80 ? COLORS.accentGreen : score >= 60 ? COLORS.accentGold : COLORS.accentRed;
  const verdict = score >= 80 ? "APPROVE" : score >= 60 ? "CONDITIONAL" : "REJECT";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width={200} height={180} style={{ overflow: "visible" }}>
        {/* Background track */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1E2330" strokeWidth={14}
          strokeDasharray={circumference} strokeDashoffset={circumference * 0.25}
          strokeLinecap="round" transform={`rotate(135 ${cx} ${cy})`} />
        {/* Score arc */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={scoreColor} strokeWidth={14}
          strokeDasharray={circumference} strokeDashoffset={dashOffset + circumference * 0.25}
          strokeLinecap="round" transform={`rotate(135 ${cx} ${cy})`}
          style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)", filter: `drop-shadow(0 0 10px ${scoreColor})` }} />
        {/* Score text */}
        <text x={cx} y={cy - 8} textAnchor="middle" fill={scoreColor}
          style={{ fontSize: 38, fontWeight: 800, fontFamily: "'Courier New', monospace" }}>{animScore}</text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill={COLORS.muted}
          style={{ fontSize: 12, fontFamily: "monospace" }}>/ 100</text>
        <text x={cx} y={cy + 36} textAnchor="middle" fill={scoreColor}
          style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.15em" }}>{verdict}</text>
        {/* Tick marks */}
        {[0, 25, 50, 75, 100].map(v => {
          const a = (135 + v * 2.7) * Math.PI / 180;
          const x1 = cx + (r - 20) * Math.cos(a), y1 = cy + (r - 20) * Math.sin(a);
          const x2 = cx + (r - 12) * Math.cos(a), y2 = cy + (r - 12) * Math.sin(a);
          return <line key={v} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2A3048" strokeWidth={2} />;
        })}
      </svg>
      <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
        {[{ label: "≥80 Approve", c: COLORS.accentGreen }, { label: "60–80 Conditional", c: COLORS.accentGold }, { label: "<60 Reject", c: COLORS.accentRed }].map(x => (
          <div key={x.label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: COLORS.muted }}>
            <div style={{ width: 8, height: 8, borderRadius: 2, background: x.c }} />
            {x.label}
          </div>
        ))}
      </div>
    </div>
  );
};
