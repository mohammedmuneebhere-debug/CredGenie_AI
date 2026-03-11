import { COLORS } from './BaseComponents';

export const NetworkGraph = () => {
  const nodes = [
    { id: "ATPL", x: 200, y: 150, color: COLORS.accent, r: 32, label: "Arjuna\nTextiles", sub: "(Borrower)" },
    { id: "RKS", x: 80, y: 70, color: COLORS.accentGreen, r: 22, label: "Ravi Kumar\nSharma", sub: "MD - Clean" },
    { id: "PM", x: 80, y: 230, color: COLORS.accentGreen, r: 22, label: "Priya\nMehta", sub: "CFO - Clean" },
    { id: "SN", x: 330, y: 80, color: COLORS.accentRed, r: 22, label: "Suresh\nNaidu", sub: "⚠ DIN Link" },
    { id: "BE", x: 430, y: 80, color: COLORS.accentRed, r: 28, label: "Balaji\nExports", sub: "NPA 2023" },
    { id: "ABC", x: 160, y: 270, color: COLORS.muted, r: 18, label: "ABC\nFashions", sub: "Active" },
    { id: "XYZ", x: 80, y: 160, color: COLORS.muted, r: 18, label: "XYZ\nTrading", sub: "Active" },
  ];
  const edges = [
    { from: "ATPL", to: "RKS", dashed: false },
    { from: "ATPL", to: "PM", dashed: false },
    { from: "ATPL", to: "SN", dashed: false },
    { from: "SN", to: "BE", dashed: true, alert: true },
    { from: "PM", to: "ABC", dashed: false },
    { from: "RKS", to: "XYZ", dashed: false },
  ];
  const getPos = (id: string) => nodes.find(n => n.id === id)!;
  return (
    <div style={{ position: "relative", width: "100%", height: 300 }}>
      <svg width="100%" height={300} viewBox="0 0 500 300">
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill={COLORS.accentRed} />
          </marker>
        </defs>
        {edges.map((e, i) => {
          const f = getPos(e.from), t = getPos(e.to);
          return (
            <line key={i} x1={f.x} y1={f.y} x2={t.x} y2={t.y}
              stroke={e.alert ? COLORS.accentRed : "#2A3048"}
              strokeWidth={e.alert ? 2.5 : 1.5}
              strokeDasharray={e.dashed ? "5,3" : "none"}
              markerEnd={e.alert ? "url(#arrow)" : undefined}
              opacity={0.8} />
          );
        })}
        {nodes.map(n => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={n.r + 4} fill={`${n.color}18`} />
            <circle cx={n.x} cy={n.y} r={n.r} fill="#13161F" stroke={n.color} strokeWidth={2}
              style={{ filter: n.id === "BE" ? `drop-shadow(0 0 8px ${COLORS.accentRed})` : undefined }} />
            {n.label.split("\n").map((line, li) => (
              <text key={li} x={n.x} y={n.y + (li - 0.3) * 11} textAnchor="middle"
                fill={n.color} style={{ fontSize: 9, fontWeight: 700 }}>{line}</text>
            ))}
            <text x={n.x} y={n.y + n.r + 14} textAnchor="middle"
              fill={COLORS.muted} style={{ fontSize: 9 }}>{n.sub}</text>
          </g>
        ))}
      </svg>
      <div style={{
        position: "absolute", top: 8, right: 8, background: "#FF47571A",
        border: "1px solid #FF4757", borderRadius: 8, padding: "6px 12px",
        fontSize: 11, color: COLORS.accentRed, fontWeight: 700,
      }}>⚠ Correlated NPA Risk Detected</div>
    </div>
  );
};
