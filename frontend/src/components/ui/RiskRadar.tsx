import { COLORS, AnimatedBar } from './BaseComponents';

export const RiskRadar = () => {
  const categories = [
    { label: "Financial", score: 71, color: COLORS.accentGold },
    { label: "Promoter", score: 52, color: COLORS.accentRed },
    { label: "Legal", score: 65, color: COLORS.accentOrange },
    { label: "GST/Tax", score: 40, color: COLORS.accentRed },
    { label: "Sector", score: 62, color: COLORS.accentGold },
    { label: "Collateral", score: 78, color: COLORS.accentGreen },
  ];
  const n = categories.length;
  const cx = 130, cy = 130, r = 90;
  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getPoint = (i: number, ratio: number) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    return {
      x: cx + r * ratio * Math.cos(angle),
      y: cy + r * ratio * Math.sin(angle),
    };
  };

  const polyPoints = categories.map((c, i) => getPoint(i, c.score / 100));
  const polyStr = polyPoints.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
      <svg width={260} height={260}>
        {/* Grid levels */}
        {levels.map(l => (
          <polygon key={l}
            points={categories.map((_, i) => { const p = getPoint(i, l); return `${p.x},${p.y}`; }).join(" ")}
            fill="none" stroke="#1E2330" strokeWidth={1} />
        ))}
        {/* Axes */}
        {categories.map((_, i) => {
          const p = getPoint(i, 1);
          return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#1E2330" strokeWidth={1} />;
        })}
        {/* Score polygon */}
        <polygon points={polyStr} fill={`${COLORS.accent}25`} stroke={COLORS.accent}
          strokeWidth={2} style={{ filter: `drop-shadow(0 0 6px ${COLORS.accent}60)` }} />
        {/* Score dots */}
        {polyPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={5} fill={categories[i].color}
            style={{ filter: `drop-shadow(0 0 4px ${categories[i].color})` }} />
        ))}
        {/* Labels */}
        {categories.map((c, i) => {
          const p = getPoint(i, 1.22);
          return (
            <g key={i}>
              <text x={p.x} y={p.y} textAnchor="middle" fill={c.color}
                style={{ fontSize: 10, fontWeight: 700 }}>{c.label}</text>
              <text x={p.x} y={p.y + 13} textAnchor="middle" fill={COLORS.muted}
                style={{ fontSize: 10 }}>{c.score}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ flex: 1 }}>
        {categories.map(c => (
          <div key={c.label} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ fontSize: 12, color: COLORS.text }}>{c.label}</span>
              <span style={{ fontSize: 12, color: c.color, fontWeight: 700 }}>{c.score}/100</span>
            </div>
            <AnimatedBar value={c.score} color={c.color} delay={300} />
          </div>
        ))}
      </div>
    </div>
  );
};
