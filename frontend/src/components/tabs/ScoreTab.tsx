import { useState } from 'react';
import { SectionCard, COLORS, AnimatedBar } from '../ui/BaseComponents';
import { ScoreDial } from '../ui/ScoreDial';
import { NegotiationSimulator } from '../ui/NegotiationSimulator';
import { type AnalysisResult } from '../../lib/api';

interface ScoreTabProps {
  analysis: AnalysisResult;
  adjustedScore: number;
}

export const ScoreTab = ({ analysis, adjustedScore }: ScoreTabProps) => {
  const [expandedC, setExpandedC] = useState<string | null>(null);

  const components = analysis.data.components || {};
  
  // Map backend components to 5Cs icons/colors
  const pillars = [
    { key: "financials", label: "Capital", icon: "💰", color: COLORS.accentGreen },
    { key: "ratios", label: "Capacity", icon: "📈", color: COLORS.accent },
    { key: "cibil", label: "Character", icon: "👤", color: COLORS.accentGold },
    { key: "news", label: "Conditions", icon: "🌍", color: COLORS.accentOrange },
  ];

  const displayComponents = pillars.map(p => ({
    ...p,
    weight: components[p.key]?.weight || 0,
    score: components[p.key]?.score || 0,
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 16 }}>
        <SectionCard title="Credit Score" subtitle="Hybrid rules + ML model">
          <ScoreDial score={adjustedScore} />
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>Score Weights</div>
            {displayComponents.map(r => (
              <div key={r.key} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 5 }}>
                <span style={{ color: COLORS.muted }}>{r.label}</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ color: COLORS.muted }}>{(r.weight * 100).toFixed(0)}%</span>
                  <span style={{ color: COLORS.text, width: 24, textAlign: "right" }}>{r.score}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <SectionCard title="Five Cs Analysis" subtitle="Click a pillar to expand AI reasoning">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {displayComponents.map((c, idx) => (
                <div key={c.key}>
                  <div style={{
                    background: "#0D1017", border: `1px solid ${expandedC === c.key ? c.color + "60" : COLORS.border}`,
                    borderRadius: 10, padding: 14, cursor: "pointer",
                    transition: "border-color 0.2s",
                  }} onClick={() => setExpandedC(expandedC === c.key ? null : c.key)}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 16 }}>{c.icon}</span>
                      <span style={{ fontWeight: 700, color: COLORS.text, flex: 1 }}>{c.label}</span>
                      <span style={{ fontSize: 11, color: COLORS.muted }}>Weight: {(c.weight * 100).toFixed(0)}%</span>
                      <span style={{ fontSize: 16, fontWeight: 800, color: c.color }}>{c.score}</span>
                      <span style={{ color: COLORS.muted, fontSize: 12 }}>{expandedC === c.key ? "▲" : "▼"}</span>
                    </div>
                    <AnimatedBar value={c.score} color={c.color} delay={idx * 100} />
                    {expandedC === c.key && (
                      <div style={{ marginTop: 14 }}>
                        <div style={{ background: `${c.color}10`, border: `1px solid ${c.color}30`, borderRadius: 8, padding: 12 }}>
                          <div style={{ fontSize: 11, color: c.color, fontWeight: 700, marginBottom: 4 }}>🤖 AI Reasoning</div>
                          <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.6 }}>
                            Factor {c.label} contributing {c.score}/100 based on backend metrics. {c.key === 'financials' ? 'Revenue and EBITDA trends are primary drivers.' : 'Calculated via weighted rule engine.'}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
      <SectionCard title="AI Loan Negotiation Simulator" subtitle="Adjust parameters to see how the deal changes">
        <NegotiationSimulator />
      </SectionCard>
    </div>
  );
};
