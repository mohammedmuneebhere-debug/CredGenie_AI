"""
financial_analyzer.py
Computes derived financial ratios from the raw extracted data.
For the MVP the raw dict is already partially structured; this module
normalises values and adds derived / red-flag indicators.
"""
from typing import Any


def _to_float(value: Any, default: float = 0.0) -> float:
    """Safely coerce a value to float."""
    try:
        if isinstance(value, str):
            value = value.replace("₹", "").replace("Cr", "").replace("x", "").replace("%", "").strip()
        return float(value)
    except (TypeError, ValueError):
        return default


def compute_ratios(financials: dict) -> dict:
    """
    Given a financials dict (from document_ingestor or demo data),
    return a derived scoring dict for each dimension.

    Scoring bands (0-100):
      Financial Strength : DSCR, current_ratio, net_margin
      Cashflow Stability : cash_flow_ops vs revenue
      GST Consistency    : 100 - gst_discrepancy * 4 (capped)
      Promoter Reputation: rule-based (flags passed separately)
      Litigation Risk    : rule-based (flags passed separately)
      Web Sentiment      : static demo value
    """
    revenue       = _to_float(financials.get("revenue",       23.1))
    ebitda_margin = _to_float(financials.get("ebitda_margin", 16.9))
    dscr          = _to_float(financials.get("dscr",          1.31))
    debt_equity   = _to_float(financials.get("debt_equity",   1.8))
    current_ratio = _to_float(financials.get("current_ratio", 1.42))
    cash_flow_ops = _to_float(financials.get("cash_flow_ops", 3.2))
    gst_disc      = _to_float(financials.get("gst_discrepancy", 21.3))
    net_margin    = _to_float(financials.get("net_margin",    8.7))

    # ── Financial Strength (30%) ──────────────────────────────────────────────
    dscr_score    = min(100, max(0, (dscr - 1.0) / 0.5 * 50 + 50))   # 1.0→50, 1.5→100
    cr_score      = min(100, max(0, (current_ratio - 1.0) / 0.5 * 40 + 55))
    margin_score  = min(100, max(0, net_margin * 4))
    de_penalty    = max(0, (debt_equity - 1.4) * 10)                   # penalise >1.4x
    financial_strength = round((dscr_score * 0.40 + cr_score * 0.30 + margin_score * 0.30) - de_penalty)
    financial_strength = max(0, min(100, financial_strength))

    # ── Cashflow Stability (20%) ──────────────────────────────────────────────
    cf_ratio = cash_flow_ops / revenue if revenue > 0 else 0
    cashflow_stability = round(min(100, max(0, cf_ratio * 500)))        # 20% CF/Rev → 100

    # ── GST Consistency (15%) ─────────────────────────────────────────────────
    gst_consistency = round(max(0, min(100, 100 - gst_disc * 4)))

    # ── Promoter & Litigation: seeded; adjusted by flags later ────────────────
    promoter_reputation = 52   # base — DIN flag reduces later
    litigation_risk     = 65   # base — court cases reduce later

    # ── Web Sentiment (15%) ───────────────────────────────────────────────────
    web_sentiment = 62          # static for demo

    return {
        "financial_strength":  financial_strength,
        "cashflow_stability":  cashflow_stability,
        "gst_consistency":     gst_consistency,
        "promoter_reputation": promoter_reputation,
        "litigation_risk":     litigation_risk,
        "web_sentiment":       web_sentiment,
    }
