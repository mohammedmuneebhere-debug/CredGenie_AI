import { useState } from 'react';
import { SectionCard, COLORS } from '../ui/BaseComponents';
import { MOCK_COMPANY } from '../../lib/mockData';
import { CAM_SECTIONS } from '../../lib/camData';
import { type AnalysisResult } from '../../lib/api';

interface CamTabProps {
  analysis: AnalysisResult;
  adjustedScore: number;
}

export const CamTab = ({ analysis, adjustedScore }: CamTabProps) => {
  const [expandedCam, setExpandedCam] = useState<string | null>("exec");
  const [showExport, setShowExport] = useState(false);

  // Map backend verdict to UI status
  const getStatus = () => {
    if (analysis.verdict === 'APPROVED') return { label: 'APPROVED', color: COLORS.accentGreen, bg: '#00E5A01A' };
    if (analysis.verdict === 'CONDITIONAL_APPROVAL') return { label: 'CONDITIONAL APPROVAL', color: COLORS.accentGold, bg: '#FFB8001A' };
    return { label: 'REJECTED', color: COLORS.accentRed, bg: '#FF47571A' };
  };

  const status = getStatus();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
      {/* Export toast */}
      {showExport && (
        <div style={{
          position: "fixed", top: 20, right: 20, background: "#13161F", border: `1px solid ${COLORS.accentGreen}`,
          borderRadius: 12, padding: "16px 20px", zIndex: 1000, maxWidth: 280,
          boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
        }}>
          <div style={{ color: COLORS.accentGreen, fontWeight: 700, marginBottom: 4 }}>✓ Export Ready</div>
          <div style={{ fontSize: 12, color: COLORS.muted }}>CAM document generated. In a full deployment, this would download the file via python-docx / pdfkit.</div>
          <button onClick={() => setShowExport(false)} style={{
            marginTop: 10, background: "transparent", border: "1px solid #1E2330",
            borderRadius: 6, color: COLORS.muted, padding: "4px 12px", cursor: "pointer", fontSize: 12,
          }}>Dismiss</button>
        </div>
      )}
      
      <SectionCard title="Credit Appraisal Memo" subtitle={`${analysis.company || MOCK_COMPANY.name} • Generated ${new Date().toLocaleDateString("en-IN")}`}>
        {/* Header */}
        <div style={{ background: "#0D1017", border: "1px solid #1E2330", borderRadius: 10, padding: 20, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 11, color: COLORS.accent, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>CREDIT APPRAISAL MEMORANDUM</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text }}>{analysis.company || MOCK_COMPANY.name}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>JOB ID: {analysis.job_id} | Status: {analysis.status}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{
                background: status.bg, border: `1px solid ${status.color}`, borderRadius: 8,
                padding: "6px 16px", color: status.color, fontWeight: 700, fontSize: 14, marginBottom: 8,
              }}>{status.label}</div>
              <div style={{ fontSize: 11, color: COLORS.muted }}>Score: {adjustedScore}/100</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {(() => {
              const fin = analysis.data.financials || {};
              const getVal = (v: any) => (typeof v === 'object' && v !== null && 'value' in v) ? v.value : (v || '0');
              const getUnit = (v: any) => (typeof v === 'object' && v !== null && 'unit' in v) ? v.unit : '';
              
              return [
                { label: "Revenue (Extract)", value: `₹${getVal(fin.revenue)} ${getUnit(fin.revenue)}` },
                { label: "EBITDA margin", value: `${getVal(fin.ebitda_margin)}${getUnit(fin.ebitda_margin)}` },
                { label: "D/E Ratio", value: `${analysis.data.ratios?.debt_to_equity?.toFixed(2) || '0.00'}x` },
                { label: "DSCR", value: `${analysis.data.ratios?.dscr?.toFixed(2) || '0.00'}x` },
              ].map(m => (
                <div key={m.label} style={{ background: "#13161F", borderRadius: 6, padding: 10 }}>
                  <div style={{ fontSize: 10, color: COLORS.muted }}>{m.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.text, marginTop: 2 }}>{m.value}</div>
                </div>
              ));
            })()}
          </div>
        </div>
        {/* Sections */}
        {CAM_SECTIONS.map(section => (
          <div key={section.id} style={{ marginBottom: 8 }}>
            <div style={{
              background: "#0D1017", border: `1px solid ${expandedCam === section.id ? COLORS.accent + "40" : COLORS.border}`,
              borderRadius: 10, overflow: "hidden",
            }}>
              <div style={{
                padding: "14px 18px", cursor: "pointer", display: "flex", justifyContent: "space-between",
                alignItems: "center", borderBottom: expandedCam === section.id ? "1px solid #1E2330" : "none",
              }} onClick={() => setExpandedCam(expandedCam === section.id ? null : section.id)}>
                <span style={{ fontSize: 13, fontWeight: 700, color: expandedCam === section.id ? COLORS.accent : COLORS.text }}>{section.title}</span>
                <span style={{ color: COLORS.muted }}>{expandedCam === section.id ? "▲" : "▼"}</span>
              </div>
              {expandedCam === section.id && (
                <div style={{ padding: "16px 18px" }}>
                  <pre style={{
                    fontSize: 12.5, color: COLORS.muted, lineHeight: 1.8, whiteSpace: "pre-wrap",
                    fontFamily: "'Georgia', serif", margin: 0,
                  }}>{section.content}</pre>
                </div>
              )}
            </div>
          </div>
        ))}
      </SectionCard>
      {/* Right sidebar */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <SectionCard title="Export Options" subtitle="">
          {[
            { icon: "📄", label: "Export as Word (.docx)", sub: "Editable CAM document", color: COLORS.accent },
            { icon: "📕", label: "Export as PDF", sub: "Print-ready 12-page memo", color: COLORS.accentRed },
            { icon: "📊", label: "Export SHAP Report", sub: "Explainability appendix", color: COLORS.accentGold },
            { icon: "📬", label: "Send to Credit Committee", sub: "Email with summary", color: COLORS.accentGreen },
          ].map(btn => (
            <button key={btn.label} onClick={() => setShowExport(true)} style={{
              width: "100%", background: "#0D1017", border: `1px solid ${COLORS.border}`,
              borderRadius: 10, padding: "12px 16px", cursor: "pointer", marginBottom: 8,
              display: "flex", alignItems: "center", gap: 12, textAlign: "left",
              transition: "all 0.1s",
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = btn.color}
              onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.border}>
              <span style={{ fontSize: 20 }}>{btn.icon}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>{btn.label}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{btn.sub}</div>
              </div>
            </button>
          ))}
        </SectionCard>
        <SectionCard title="Pre-disbursement Checklist" subtitle="">
          {[
            { label: "CA-certified GST reconciliation", done: false },
            { label: "Naidu — Balaji Exports resignation proof", done: analysis.flags?.some(f => f.type === 'DIN Check') },
            { label: "IBBI Valuation Report (Machinery)", done: false },
            { label: "Insurance policy with bank beneficiary", done: false },
            { label: "Board resolution for borrowing", done: false },
            { label: "All 3 directors' personal guarantees", done: false },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 18, height: 18, border: `2px solid ${item.done ? COLORS.accentGreen : COLORS.border}`,
                borderRadius: 4, background: item.done ? COLORS.accentGreen : "transparent", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {item.done && <span style={{ color: "#000", fontSize: 12 }}>✓</span>}
              </div>
              <span style={{ fontSize: 12, color: item.done ? COLORS.accentGreen : COLORS.muted }}>{item.label}</span>
            </div>
          ))}
          <div style={{ marginTop: 10, fontSize: 11, color: COLORS.accentRed, background: "#FF47570D", padding: "8px 12px", borderRadius: 6 }}>
            ⚠ Conditions pending. Do not disburse until all are cleared.
          </div>
        </SectionCard>
      </div>
    </div>
  );
};
