from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uuid
import time
import os
import shutil
from typing import Optional, Any

from utils.document_ingestor import process_document
from utils.financial_analyzer import compute_ratios
from utils.credit_scoring import compute_credit_score

app = FastAPI(title="CredGenie AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Pydantic Models ─────────────────────────────────────────────────────────
class AnalysisResult(BaseModel):
    job_id: str
    status: str
    score: int
    verdict: str
    data: Any = {}
    flags: list = []

# ─── In-memory job store (use Redis in production) ────────────────────────────
jobs: dict = {}

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

# ─── Routes ──────────────────────────────────────────────────────────────────
@app.get("/")
def read_root():
    return {"message": "CredGenie AI API is running", "docs": "/docs"}

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    """
    Upload a financial document (PDF / image).
    Returns a job_id to poll /analysis/{job_id}.
    """
    job_id = str(uuid.uuid4())
    safe_name = file.filename.replace(" ", "_") if file.filename else "upload"
    filepath = os.path.join(UPLOAD_DIR, f"{job_id}_{safe_name}")

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # ── Process synchronously for MVP ────────────────────────────────────────
    try:
        extracted = process_document(filepath)
        ratios = compute_ratios(extracted.get("financials", {}))
        score_result = compute_credit_score(ratios, extracted.get("flags", []))
    except Exception as e:
        extracted = {}
        ratios = {}
        score_result = {"score": 0, "verdict": "ERROR", "components": {}}

    jobs[job_id] = {
        "status": "completed",
        "filename": safe_name,
        "timestamp": time.time(),
        "extracted": extracted,
        "ratios": ratios,
        "score_result": score_result,
    }

    return {
        "status": "completed",
        "job_id": job_id,
        "filename": safe_name,
        "score": score_result.get("score", 0),
        "verdict": score_result.get("verdict", "N/A"),
    }


@app.get("/analysis/{job_id}", response_model=AnalysisResult)
def get_analysis(job_id: str):
    """
    Retrieve the full analysis result for a job.
    """
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")

    job = jobs[job_id]
    score_result = job.get("score_result", {})

    return AnalysisResult(
        job_id=job_id,
        status=job["status"],
        score=score_result.get("score", 0),
        verdict=score_result.get("verdict", "N/A"),
        data={
            "financials": job.get("extracted", {}).get("financials", {}),
            "ratios": job.get("ratios", {}),
            "components": score_result.get("components", {}),
        },
        flags=job.get("extracted", {}).get("flags", []),
    )


@app.get("/demo/analysis")
def get_demo_analysis():
    """
    Returns the static demo analysis for Arjuna Textiles — no upload required.
    Used to power the frontend demo flow.
    """
    return {
        "job_id": "demo-001",
        "status": "completed",
        "score": 67,
        "verdict": "CONDITIONAL",
        "company": "Arjuna Textiles Pvt Ltd",
        "data": {
            "financials": {
                "revenue":       {"value": 23.1,  "unit": "Cr", "label": "Revenue FY25"},
                "ebitda":        {"value": 3.9,   "unit": "Cr", "label": "EBITDA FY25"},
                "ebitda_margin": {"value": 16.9,  "unit": "%",  "label": "EBITDA Margin"},
                "net_margin":    {"value": 8.7,   "unit": "%",  "label": "Net Margin"},
                "dscr":          {"value": 1.31,  "unit": "x",  "label": "DSCR"},
                "debt_equity":   {"value": 1.8,   "unit": "x",  "label": "D/E Ratio"},
                "current_ratio": {"value": 1.42,  "unit": "x",  "label": "Current Ratio"},
                "cash_flow_ops": {"value": 3.2,   "unit": "Cr", "label": "Cash Flow (Ops)"},
                "gstr_2a":       {"value": 23.1,  "unit": "Cr", "label": "GSTR-2A (Purchases)"},
                "gstr_3b":       {"value": 18.2,  "unit": "Cr", "label": "GSTR-3B (Declared)"},
                "gst_discrepancy": {"value": 21.3,"unit": "%",  "label": "GST Discrepancy", "flag": True},
            },
            "ratios": {
                "financial_strength": 71,
                "cashflow_stability":  68,
                "gst_consistency":     40,
                "promoter_reputation": 52,
                "litigation_risk":     65,
                "web_sentiment":       62,
            },
            "components": {
                "Financial Strength": {"weight": 0.30, "score": 71},
                "Cashflow Stability": {"weight": 0.20, "score": 68},
                "GST Consistency":    {"weight": 0.15, "score": 40},
                "Promoter Reputation":{"weight": 0.10, "score": 52},
                "Litigation Risk":    {"weight": 0.10, "score": 65},
                "Web Sentiment":      {"weight": 0.15, "score": 62},
            }
        },
        "flags": [
            {"type": "GST_MISMATCH", "severity": "HIGH",   "message": "GSTR-2A vs 3B Discrepancy: 21.3%"},
            {"type": "DIN_LINK",     "severity": "HIGH",   "message": "Director (Suresh Naidu) linked to NPA entity"},
            {"type": "LITIGATION",   "severity": "MEDIUM", "message": "2 MSME disputes filed (₹18L pending)"},
            {"type": "SECTOR_RISK",  "severity": "MEDIUM", "message": "Cotton prices up 18% YoY — margin pressure"},
        ]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
