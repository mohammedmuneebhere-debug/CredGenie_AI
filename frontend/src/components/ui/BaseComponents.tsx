import { useState, useEffect } from 'react';

// ─── Palette & Theme ────────────────────────────────────────────────────────
export const COLORS = {
  bg: "#0A0C10",
  surface: "#111318",
  border: "#1E2330",
  accent: "#00D4FF",
  accentGold: "#FFB800",
  accentGreen: "#00E5A0",
  accentRed: "#FF4757",
  accentOrange: "#FF6B35",
  text: "#E8EDF5",
  muted: "#6B7A99",
  card: "#13161F",
};

export function SectionCard({ title, subtitle, children }: { title: string, subtitle?: string, children: React.ReactNode }) {
  return (
    <div style={{
      background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14,
      padding: 20, display: "flex", flexDirection: "column", gap: 14,
    }}>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: COLORS.text, letterSpacing: "-0.01em" }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{subtitle}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}

export const Badge = ({ severity }: { severity: 'HIGH' | 'MEDIUM' | 'LOW' }) => {
  const cfg = {
    HIGH: { bg: "#FF47571A", border: "#FF4757", text: "#FF4757" },
    MEDIUM: { bg: "#FFB8001A", border: "#FFB800", text: "#FFB800" },
    LOW: { bg: "#00E5A01A", border: "#00E5A0", text: "#00E5A0" },
  }[severity];
  return (
    <span style={{
      background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.text,
      padding: "2px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700,
      letterSpacing: "0.05em", textTransform: "uppercase",
    }}>{severity}</span>
  );
};

export const Tag = ({ label }: { label: string }) => (
  <span style={{
    background: "#1E2330", color: COLORS.muted, padding: "2px 8px",
    borderRadius: 4, fontSize: 11, marginRight: 4,
  }}>{label}</span>
);

export const AnimatedBar = ({ value, color, delay = 0 }: { value: number, color: string, delay?: number }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return (
    <div style={{ background: "#1E2330", borderRadius: 4, height: 8, overflow: "hidden", flex: 1 }}>
      <div style={{
        width: `${width}%`, background: color, height: "100%",
        transition: "width 1s cubic-bezier(0.4,0,0.2,1)", borderRadius: 4,
        boxShadow: `0 0 8px ${color}60`,
      }} />
    </div>
  );
};
