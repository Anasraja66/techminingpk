import json
from typing import Any

import httpx

from app.core.config import settings

SERVICE_CATALOG: dict[str, str] = {
    "exploration": "Space-Borne Mineral AI Exploration — Sentinel-2 + ASTER spectral anomaly mapping & Random Forest prospectivity scoring.",
    "weighbridge": "Smart Weighbridge & e-Bilti — Automated dispatch verification, tamper-proof weight slips & pit-to-port reconciliation.",
    "fleet": "Predictive Fleet & Fuel-Loss AI — Excavator/haul-truck telemetry, fuel anomaly detection & predictive maintenance.",
    "grade": "AI Ore Blending & Grade Optimization — Real-time stockpile blending & mill-feed consistency.",
}

SYSTEM_INSTRUCTIONS = """You are TechMining Global's site advisor for mining and exploration operations.
Recommend only from these serviceId values:
- exploration: Space-Borne Mineral AI Exploration
- weighbridge: Smart Weighbridge & e-Bilti
- fleet: Predictive Fleet & Fuel-Loss AI
- grade: AI Ore Blending & Grade Optimization

Return strict JSON matching:
{
  "summary": "2 concise sentences summarizing the site's primary opportunity or bottleneck.",
  "recommendations": [
    {
      "serviceId": "exploration|weighbridge|fleet|grade",
      "match": 0-100,
      "why": "1-2 plain sentences tied to the site details.",
      "firstSteps": ["action 1", "action 2"]
    }
  ],
  "nextSteps": ["step 1", "step 2", "Book a TechMining Area Audit"]
}"""


def _fallback_advice(payload: dict[str, Any]) -> dict[str, Any]:
    """Deterministic domain-rule fallback when no external LLM API key is configured."""
    text = " ".join(
        [
            str(payload.get("mineral", "")),
            str(payload.get("location", "")),
            str(payload.get("stage", "")),
            " ".join(payload.get("challenges", [])),
            str(payload.get("description", "")),
            str(payload.get("goals", "")),
        ]
    ).lower()

    recs: list[dict[str, Any]] = []

    if any(k in text for k in ("explor", "target", "drill", "concession", "chagai", "copper", "chromite", "lithium", "satellite", "greenfield")):
        recs.append(
            {
                "serviceId": "exploration",
                "match": 94,
                "why": "Your site needs high-confidence drill targeting before committing capital to trenching or drilling.",
                "firstSteps": [
                    "Share concession boundary coordinates (KML/GeoJSON) for Sentinel-2 SWIR + ASTER screening.",
                    "Review top-ranked Random Forest anomaly cells with a TechMining geologist.",
                ],
            }
        )

    if any(k in text for k in ("weigh", "truck", "bilti", "dispatch", "theft", "tonnage", "port")):
        recs.append(
            {
                "serviceId": "weighbridge",
                "match": 88,
                "why": "Digital weighbridge and e-Bilti tracking closes tonnage leakage between pit and buyer.",
                "firstSteps": [
                    "Audit current weighbridge slip workflow and dispatch checkpoints.",
                    "Deploy automated e-Bilti reconciliation per haul trip.",
                ],
            }
        )

    if any(k in text for k in ("fuel", "diesel", "fleet", "excavator", "maintenance", "downtime")):
        recs.append(
            {
                "serviceId": "fleet",
                "match": 84,
                "why": "Fleet telemetry flags abnormal fuel burn and early mechanical wear before unplanned downtime.",
                "firstSteps": [
                    "Baseline daily diesel consumption per machine and haul cycle.",
                    "Enable anomaly alerts for idle burn and off-route movement.",
                ],
            }
        )

    if any(k in text for k in ("grade", "blend", "stockpile", "assay", "mill", "purity")):
        recs.append(
            {
                "serviceId": "grade",
                "match": 82,
                "why": "Blending optimization keeps shipped ore grade consistent and avoids buyer penalty deductions.",
                "firstSteps": [
                    "Map active stockpile assays and target buyer cut-off specs.",
                    "Generate daily blending ratios across high- and low-grade benches.",
                ],
            }
        )

    if not recs:
        recs.append(
            {
                "serviceId": "exploration",
                "match": 85,
                "why": "Starting with satellite prospectivity screening gives you a clear spatial baseline across your concession.",
                "firstSteps": [
                    "Submit your concession licence boundaries or coordinates.",
                    "Receive a ranked GeoTIFF/KML prospectivity map reviewed by a geologist.",
                ],
            }
        )

    mineral = payload.get("mineral") or "mineral"
    location = payload.get("location") or "your concession"
    return {
        "summary": f"For {mineral} operations in {location}, prioritizing spatial screening and operational visibility will cut wasted field spend. Focusing on the highest-impact module first lets you validate ROI within one audit cycle.",
        "recommendations": recs[:4],
        "nextSteps": [
            "Prepare your concession coordinates or KML boundary file.",
            "Confirm your target commodity and primary operational bottleneck.",
            "Book a TechMining Area Audit to scope a pilot deliverable.",
        ],
    }


async def generate_site_advice(payload: dict[str, Any]) -> dict[str, Any]:
    """Generate structured AI Site Advisor recommendations via OpenAI, Gemini, or fallback."""
    site_prompt = (
        f"Mineral: {payload.get('mineral') or 'not given'}\n"
        f"Location: {payload.get('location') or 'not given'}\n"
        f"Stage: {payload.get('stage') or 'not given'}\n"
        f"Challenges: {', '.join(payload.get('challenges') or []) or 'not given'}\n"
        f"Site description: {payload.get('description', '')}\n"
        f"Goals: {payload.get('goals') or 'not given'}\n"
        "Return strict JSON."
    )

    if settings.openai_api_key:
        async with httpx.AsyncClient(timeout=25.0) as client:
            resp = await client.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {settings.openai_api_key}"},
                json={
                    "model": settings.openai_model,
                    "response_format": {"type": "json_object"},
                    "messages": [
                        {"role": "system", "content": SYSTEM_INSTRUCTIONS},
                        {"role": "user", "content": site_prompt},
                    ],
                },
            )
            resp.raise_for_status()
            content = resp.json()["choices"][0]["message"]["content"]
            return json.loads(content)

    if settings.gemini_api_key:
        url = (
            f"https://generativelanguage.googleapis.com/v1beta/models/"
            f"{settings.gemini_model}:generateContent?key={settings.gemini_api_key}"
        )
        async with httpx.AsyncClient(timeout=25.0) as client:
            resp = await client.post(
                url,
                json={
                    "contents": [{"parts": [{"text": f"{SYSTEM_INSTRUCTIONS}\n\n{site_prompt}"}]}],
                    "generationConfig": {"responseMimeType": "application/json"},
                },
            )
            resp.raise_for_status()
            text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
            return json.loads(text)

    return _fallback_advice(payload)
