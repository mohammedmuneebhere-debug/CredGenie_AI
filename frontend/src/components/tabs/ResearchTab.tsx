import { useState } from 'react';
import { SectionCard, COLORS, Badge, Tag } from '../ui/BaseComponents';
import { NetworkGraph } from '../ui/NetworkGraph';
import { RiskRadar } from '../ui/RiskRadar';
import { type AnalysisResult } from '../../lib/api';

interface ResearchTabProps {
  analysis: AnalysisResult;
  scoreAdjust: number;
  setScoreAdjust: (val: any) => void;
  adjustedScore: number;
}

export const ResearchTab = ({ analysis, scoreAdjust, setScoreAdjust, adjustedScore }: ResearchTabProps) => {
  const [qualNote, setQualNote] = useState("");
  const [notes, setNotes] = useState([
    { text: "Promoter confirmed 18yr industry experience verbally", time: "10:42 AM", score: 0 },
  ]);

  const addNote = () => {
    if (!qualNote.trim()) return;
    const isPositive = qualNote.toLowerCase().includes("good") || qualNote.toLowerCase().includes("strong") || qualNote.toLowerCase().includes("clean");
    const delta = isPositive ? 2 : -3;
    setNotes(prev => [...prev, { text: qualNote, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), score: delta }]);
    setScoreAdjust((prev: number) => prev + delta);
    setQualNote("");
  };

  const findings = analysis.flags.map(f => ({
    icon: f.type.toLowerCase().includes("gst") ? "🧾" : f.type.toLowerCase().includes("cibil") ? "🛡" : "🚨",
    source: f.type,
    severity: f.severity,
    title: f.type,
    detail: f.message,
    tags: [f.severity]
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <SectionCard title="Promoter Network Graph" subtitle="DIN-based entity linkage analysis">
          <NetworkGraph />
        </SectionCard>
        <SectionCard title="Risk Radar" subtitle="Multi-dimensional risk scoring">
          <RiskRadar />
        </SectionCard>
      </div>
      <SectionCard title="Research Findings" subtitle="AI-aggregated from MCA, e-Courts, GSTN, CIBIL, and News">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {findings.map((f, i) => (
            <div key={i} style={{
              background: "#0D1017", border: `1px solid ${f.severity === "HIGH" ? "#FF475720" : COLORS.border}`,
              borderRadius: 10, padding: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ fontSize: 18 }}>{f.icon}</span>
                <span style={{ fontSize: 11, color: COLORS.muted, flex: 1 }}>{f.source}</span>
                <Badge severity={f.severity as "HIGH" | "MEDIUM" | "LOW"} />
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.6, marginBottom: 8 }}>{f.detail}</div>
              <div>{f.tags.map((t: string) => <Tag key={t} label={t} />)}</div>
            </div>
          ))}
          {findings.length === 0 && <div style={{ textAlign: "center", color: COLORS.muted, padding: 20 }}>No research risks identified.</div>}
        </div>
      </SectionCard>
      {/* Qualitative notes portal */}
      <SectionCard title="Analyst Qualitative Notes" subtitle="Add notes to dynamically adjust credit score">
        <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
          <input value={qualNote} onChange={e => setQualNote(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addNote()}
            placeholder="Add observation (e.g. 'strong references from buyers')"
            style={{
              flex: 1, background: "#0D1017", border: "1px solid #1E2330", borderRadius: 8,
              padding: "10px 14px", color: COLORS.text, fontSize: 13, outline: "none",
            }} />
          <button onClick={addNote} style={{
            background: COLORS.accent, color: "#000", border: "none", borderRadius: 8,
            padding: "10px 20px", fontWeight: 700, fontSize: 13, cursor: "pointer",
          }}>Add Note</button>
        </div>
        {scoreAdjust !== 0 && (
          <div style={{
            background: scoreAdjust > 0 ? "#00E5A015" : "#FF475715",
            border: `1px solid ${scoreAdjust > 0 ? "#00E5A040" : "#FF475740"}`,
            borderRadius: 8, padding: "8px 14px", marginBottom: 10, fontSize: 12,
            color: scoreAdjust > 0 ? COLORS.accentGreen : COLORS.accentRed,
          }}>
            Score adjustment from notes: {scoreAdjust > 0 ? "+" : ""}{scoreAdjust} pts → New score: {adjustedScore}/100
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {notes.map((n, i) => (
            <div key={i} style={{ background: "#0D1017", border: "1px solid #1E2330", borderRadius: 8, padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 12, color: COLORS.text }}>{n.text}</div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                {n.score !== 0 && <span style={{ fontSize: 11, color: n.score > 0 ? COLORS.accentGreen : COLORS.accentRed, fontWeight: 700 }}>{n.score > 0 ? "+" : ""}{n.score}pts</span>}
                <span style={{ fontSize: 11, color: COLORS.muted }}>{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
};
