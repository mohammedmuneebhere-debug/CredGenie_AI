"""
credit_scoring.py
Hybrid credit scoring engine — deterministic weighted rubric.

Final Score (0–100):
  0.30 × FinancialStrength
  0.20 × CashflowStability
  0.15 × GSTConsistency
  0.10 × PromoterReputation
  0.10 × LitigationRiskScore (inverted penalty)
  0.15 × WebSentimentSectorScore

Decision thresholds:
  ≥80 → APPROVE
  60–79 → CONDITIONAL
  <60 → REJECT
"""
from typing import List


WEIGHTS = {
    "financial_strength":  0.30,
    "cashflow_stability":  0.20,
    "gst_consistency":     0.15,
    "promoter_reputation": 0.10,
    "litigation_risk":     0.10,
    "web_sentiment":       0.15,
}

FLAG_PENALTIES = {
    "DIN_LINK":     {"promoter_reputation": -15},
    "GST_MISMATCH": {"gst_consistency":     -20},
    "LITIGATION":   {"litigation_risk":     -10},
    "SECTOR_RISK":  {"web_sentiment":       -5},
}


def compute_credit_score(ratios: dict, flags: List[dict]) -> dict:
    """
    Takes the ratio scores dict and a list of flag dicts (type + severity)
    and returns:
      - score      : int 0–100
      - verdict    : APPROVE / CONDITIONAL / REJECT
      - components : per-factor scores + weights
    """
    # Start from computed ratios, apply flag penalties
    adjusted = dict(ratios)

    for flag in flags:
        flag_type = flag.get("type", "")
        if flag_type in FLAG_PENALTIES:
            for dimension, delta in FLAG_PENALTIES[flag_type].items():
                adjusted[dimension] = max(0, min(100, adjusted.get(dimension, 50) + delta))

    # Weighted sum
    raw_score = sum(
        adjusted.get(dim, 50) * weight
        for dim, weight in WEIGHTS.items()
    )
    score = max(0, min(100, round(raw_score)))

    if score >= 80:
        verdict = "APPROVE"
    elif score >= 60:
        verdict = "CONDITIONAL"
    else:
        verdict = "REJECT"

    components = {
        dim: {"weight": weight, "score": adjusted.get(dim, 50)}
        for dim, weight in WEIGHTS.items()
    }

    return {
        "score":      score,
        "verdict":    verdict,
        "components": components,
    }
