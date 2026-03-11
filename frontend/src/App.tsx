import { useState, useEffect } from 'react';
import { COLORS } from './components/ui/BaseComponents';
import { MOCK_COMPANY } from './lib/mockData';
import { IngestorTab } from './components/tabs/IngestorTab';
import { ResearchTab } from './components/tabs/ResearchTab';
import { ScoreTab } from './components/tabs/ScoreTab';
import { CamTab } from './components/tabs/CamTab';
import { getDemoAnalysis, type AnalysisResult } from './lib/api';

const TABS = [
  { id: "ingest", label: "📄 Data Ingestor", short: "Ingestor" },
  { id: "research", label: "🔍 Research Agent", short: "Research" },
  { id: "score", label: "📊 Credit Score", short: "Score" },
  { id: "cam", label: "📋 CAM Output", short: "CAM" },
];

export default function App() {
  const [tab, setTab] = useState("ingest");
  const [scoreAdjust, setScoreAdjust] = useState(0);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDemo() {
      try {
        const data = await getDemoAnalysis();
        setAnalysis(data);
      } catch (err) {
        console.error("Failed to load demo analysis:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDemo();
  }, []);

  const baseScore = analysis?.score || 67;
  const adjustedScore = Math.min(100, Math.max(0, baseScore + scoreAdjust));

  if (loading) {
    return (
      <div style={{ background: COLORS.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.text }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 16 }}>CredGenie <span style={{ color: COLORS.accent }}>AI</span></div>
          <div style={{ color: COLORS.muted }}>Initializing Autonomous Credit Intelligence...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", color: COLORS.text, fontFamily: "'Crimson Text', 'Georgia', serif" }}>
      {/* Header */}
      <div style={{
        borderBottom: `1px solid ${COLORS.border}`,
        background: "linear-gradient(180deg, #0F1218 0%, #0A0C10 100%)",
        padding: "0 32px",
      }}>
        <div style={{ maxWidth: 1400, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0 0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 38, height: 38, background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentGold})`,
                borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, fontWeight: 900, color: "#000",
              }}>C</div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: COLORS.text, fontFamily: "Georgia, serif" }}>
                  CredGenie <span style={{ color: COLORS.accent }}>AI</span>
                </div>
                <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Autonomous Credit Intelligence Platform
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>{analysis?.company || MOCK_COMPANY.name}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{MOCK_COMPANY.sector} • {MOCK_COMPANY.location}</div>
              </div>
              <div style={{
                background: adjustedScore >= 80 ? "#00E5A020" : adjustedScore >= 60 ? "#FFB80020" : "#FF475720",
                border: `1px solid ${adjustedScore >= 80 ? COLORS.accentGreen : adjustedScore >= 60 ? COLORS.accentGold : COLORS.accentRed}`,
                borderRadius: 10, padding: "8px 16px", textAlign: "center",
              }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: adjustedScore >= 80 ? COLORS.accentGreen : adjustedScore >= 60 ? COLORS.accentGold : COLORS.accentRed, fontFamily: "monospace" }}>
                  {adjustedScore}
                </div>
                <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: "0.1em" }}>CREDIT SCORE</div>
              </div>
              <div style={{
                background: "#FFB8001A", border: "1px solid #FFB80050", borderRadius: 8,
                padding: "6px 14px", fontSize: 12, fontWeight: 700, color: COLORS.accentGold,
              }}>
                VIVRITI CAPITAL • IIT HYDERABAD
              </div>
            </div>
          </div>
          {/* Tab navigation */}
          <div style={{ display: "flex", gap: 4, marginTop: 12 }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                background: tab === t.id ? COLORS.card : "transparent",
                border: `1px solid ${tab === t.id ? COLORS.accent + "60" : "transparent"}`,
                borderBottom: tab === t.id ? `1px solid ${COLORS.card}` : "1px solid transparent",
                borderRadius: "8px 8px 0 0",
                color: tab === t.id ? COLORS.accent : COLORS.muted,
                padding: "10px 20px", cursor: "pointer", fontSize: 13, fontWeight: tab === t.id ? 700 : 400,
                transition: "all 0.15s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 32px" }}>
        {tab === "ingest" && <IngestorTab onAnalysisComplete={(res: AnalysisResult) => setAnalysis(res)} />}
        {tab === "research" && analysis && <ResearchTab analysis={analysis} scoreAdjust={scoreAdjust} setScoreAdjust={setScoreAdjust} adjustedScore={adjustedScore} />}
        {tab === "score" && analysis && <ScoreTab analysis={analysis} adjustedScore={adjustedScore} />}
        {tab === "cam" && analysis && <CamTab analysis={analysis} adjustedScore={adjustedScore} />}
      </div>
    </div>
  );
}
