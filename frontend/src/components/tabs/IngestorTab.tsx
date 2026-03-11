import { useState } from 'react';
import { SectionCard, COLORS } from '../ui/BaseComponents';
import { docs } from '../../lib/mockData';
import { getDemoAnalysis, type AnalysisResult } from '../../lib/api';

interface IngestorTabProps {
  onAnalysisComplete: (res: AnalysisResult) => void;
}

export const IngestorTab = ({ onAnalysisComplete }: IngestorTabProps) => {
  const [localProgress, setLocalProgress] = useState<Record<string, number>>({});
  const [analyzed, setAnalyzed] = useState(false);
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);

  const simulate = async () => {
    // 1. Start progress bars
    docs.forEach((doc, i) => {
      setTimeout(() => {
        setLocalProgress(prev => ({ ...prev, [doc.name]: 0 }));
        let val = 0;
        const iv = setInterval(() => {
          val += Math.random() * 15 + 5;
          if (val >= 100) { val = 100; clearInterval(iv); }
          setLocalProgress(prev => ({ ...prev, [doc.name]: Math.floor(val) }));
        }, 100);
      }, i * 400);
    });

    // 2. Fetch real demo data from backend
    try {
      const data = await getDemoAnalysis();
      
      // 3. Mark as analyzed after bars finish
      setTimeout(() => {
        setAnalyzed(true);
        setAnalysisData(data);
        onAnalysisComplete(data);
      }, docs.length * 400 + 1000);
    } catch (err) {
      console.error("Analysis simulation failed:", err);
    }
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {/* Left: Upload panel */}
      <div>
        <SectionCard title="Document Upload" subtitle="Drag & drop or click to upload financial documents">
          <div style={{
            border: `2px dashed ${COLORS.border}`, borderRadius: 12, padding: 24,
            textAlign: "center", background: "#0D1017", marginBottom: 16, cursor: "pointer",
          }} onClick={simulate}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📂</div>
            <div style={{ color: COLORS.muted, fontSize: 13 }}>Click to simulate document analysis</div>
            <div style={{ color: COLORS.accent, fontSize: 12, marginTop: 4 }}>PDF, Excel, Images supported</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {docs.map(doc => (
              <div key={doc.name} style={{
                background: "#0D1017", border: `1px solid ${COLORS.border}`, borderRadius: 8,
                padding: "10px 14px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div>
                    <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600 }}>{doc.name}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{doc.type} • {doc.size}</div>
                  </div>
                  <div style={{ fontSize: 11, color: localProgress[doc.name] === 100 ? COLORS.accentGreen : COLORS.accent }}>
                    {localProgress[doc.name] === 100 ? `✓ ${doc.fields} fields` : localProgress[doc.name] ? `${localProgress[doc.name]}%` : "⏳ Queued"}
                  </div>
                </div>
                {localProgress[doc.name] !== undefined && localProgress[doc.name] < 100 && (
                  <div style={{ background: "#1E2330", borderRadius: 2, height: 3 }}>
                    <div style={{ height: 3, background: COLORS.accent, width: `${localProgress[doc.name]}%`, transition: "width 0.2s", borderRadius: 2 }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
      {/* Right: Extracted fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <SectionCard title="Extracted Fields" subtitle={analyzed ? "AI-extracted financial signals" : "Run analysis to extract fields"}>
          {analyzed && analysisData ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {Object.entries(analysisData.data.financials || {}).map(([label, value]) => (
                <div key={label} style={{
                  background: "#0D1017", border: `1px solid ${COLORS.border}`,
                  borderRadius: 8, padding: "10px 12px",
                }}>
                  <div style={{ fontSize: 11, color: COLORS.muted, textTransform: "capitalize" }}>{label.replace(/_/g, ' ')}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.text, marginTop: 2 }}>
                    {typeof value === 'object' && value !== null && 'value' in value
                      ? `${(value as any).value} ${(value as any).unit || ''}`
                      : String(value)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", color: COLORS.muted, padding: 40, fontSize: 13 }}>
              {analysisData ? "Processing..." : "Click 'simulate document analysis' to extract fields"}
            </div>
          )}
        </SectionCard>
        
        {analyzed && analysisData?.flags?.some(f => f.severity === 'HIGH') && (
          <SectionCard title="Risk Alert">
            {analysisData.flags.filter(f => f.severity === 'HIGH').map((flag, idx) => (
              <div key={idx} style={{ background: "#FF47570D", border: "1px solid #FF475730", borderRadius: 10, padding: 16, marginBottom: 8 }}>
                <div style={{ color: COLORS.accentRed, fontWeight: 700, fontSize: 13, marginBottom: 4 }}>⚠ {flag.type}</div>
                <div style={{ fontSize: 12, color: COLORS.text, lineHeight: 1.5 }}>
                  {flag.message}
                </div>
              </div>
            ))}
          </SectionCard>
        )}
      </div>
    </div>
  );
};
