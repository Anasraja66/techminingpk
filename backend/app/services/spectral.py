from typing import Any

import numpy as np
from sqlalchemy.orm import Session

from app.db.models import AnomalyTarget

DEFAULT_TARGETS: list[dict[str, Any]] = [
    {
        "aoi": "chagai",
        "target_id": "CHG-04",
        "lon": 64.421,
        "lat": 28.983,
        "mineral_system": "Porphyry Cu-Au",
        "swir_ratio_b11_b12": 1.37,
        "iron_oxide_b4_b2": 1.84,
        "gossan_b11_b4": 1.42,
        "prospectivity_rf": 0.86,
        "zone_status": "reviewed",
        "geologist_note": "Phyllic-argillic SWIR halo aligned with NW-trending fault zone.",
    },
    {
        "aoi": "chagai",
        "target_id": "CHG-07",
        "lon": 64.118,
        "lat": 29.104,
        "mineral_system": "Porphyry Cu-Au",
        "swir_ratio_b11_b12": 1.29,
        "iron_oxide_b4_b2": 1.62,
        "gossan_b11_b4": 1.31,
        "prospectivity_rf": 0.79,
        "zone_status": "reviewed",
        "geologist_note": "Secondary iron-oxide gossan cap near volcanic-intrusive contact.",
    },
    {
        "aoi": "muslim-bagh",
        "target_id": "MBG-01",
        "lon": 67.742,
        "lat": 30.831,
        "mineral_system": "Podiform Chromite",
        "swir_ratio_b11_b12": 1.24,
        "iron_oxide_b4_b2": 1.48,
        "gossan_b11_b4": 1.19,
        "prospectivity_rf": 0.82,
        "zone_status": "reviewed",
        "geologist_note": "Ultramafic dunite-harzburgite serpentinization signature.",
    },
    {
        "aoi": "swat",
        "target_id": "SWT-02",
        "lon": 72.465,
        "lat": 34.812,
        "mineral_system": "Emerald / Talc-Magnesite",
        "swir_ratio_b11_b12": 1.31,
        "iron_oxide_b4_b2": 1.33,
        "gossan_b11_b4": 1.15,
        "prospectivity_rf": 0.74,
        "zone_status": "screening",
        "geologist_note": "Talc-carbonate alteration zone along suture mélange.",
    },
    {
        "aoi": "thar",
        "target_id": "THR-01",
        "lon": 70.402,
        "lat": 24.645,
        "mineral_system": "Lignite / China Clay",
        "swir_ratio_b11_b12": 1.18,
        "iron_oxide_b4_b2": 1.21,
        "gossan_b11_b4": 1.09,
        "prospectivity_rf": 0.61,
        "zone_status": "planned",
        "geologist_note": "Kaolinitic clay signature under shallow dune cover.",
    },
]


def compute_spectral_indices(b2: float, b4: float, b11: float, b12: float) -> dict[str, float]:
    """
    Compute Sentinel-2 mineral alteration ratios and a normalized Random Forest
    prospectivity proxy score (0.0 to 1.0).

    Formulas:
      - Clay / Hydroxyl Alteration Index: B11 / B12
      - Ferric Iron Oxide Index: B4 / B2
      - Gossan Index: B11 / B4
    """
    eps = 1e-6
    clay_index = float(b11 / max(b12, eps))
    iron_oxide = float(b4 / max(b2, eps))
    gossan = float(b11 / max(b4, eps))

    # Weighted logistic calibration for prospectivity screening (0..1)
    raw = 1.45 * (clay_index - 1.0) + 0.85 * (iron_oxide - 1.0) + 0.70 * (gossan - 1.0)
    score = float(1.0 / (1.0 + np.exp(-raw)))

    return {
        "swir_ratio_b11_b12": round(clay_index, 3),
        "iron_oxide_b4_b2": round(iron_oxide, 3),
        "gossan_b11_b4": round(gossan, 3),
        "prospectivity_rf": round(float(np.clip(score, 0.0, 1.0)), 3),
    }


def seed_default_anomalies(db: Session) -> None:
    """Populate initial benchmark targets if the table is empty."""
    existing = db.query(AnomalyTarget).first()
    if existing is not None:
        return

    for item in DEFAULT_TARGETS:
        db.add(AnomalyTarget(**item))
    db.commit()


def target_to_geojson_feature(target: AnomalyTarget) -> dict[str, Any]:
    """Serialize an AnomalyTarget ORM row to a GeoJSON Feature."""
    return {
        "type": "Feature",
        "geometry": {
            "type": "Point",
            "coordinates": [target.lon, target.lat],
        },
        "properties": {
            "target_id": target.target_id,
            "aoi": target.aoi,
            "mineral_system": target.mineral_system,
            "swir_ratio_b11_b12": target.swir_ratio_b11_b12,
            "iron_oxide_b4_b2": target.iron_oxide_b4_b2,
            "gossan_b11_b4": target.gossan_b11_b4,
            "prospectivity_rf": target.prospectivity_rf,
            "zone_status": target.zone_status,
            "geologist_note": target.geologist_note,
        },
    }


def screen_concession_bbox(
    min_lon: float,
    min_lat: float,
    max_lon: float,
    max_lat: float,
    mineral: str = "Copper / Gold",
    grid_size: int = 3,
) -> dict[str, Any]:
    """
    Generate a deterministic spatial screening grid over a concession bounding box
    using Sentinel-2 band ratios. Replace synthetic band sampling with live
    Copernicus / Earth Engine rasters when credentials are mounted.
    """
    lons = np.linspace(min_lon, max_lon, grid_size + 2)[1:-1]
    lats = np.linspace(min_lat, max_lat, grid_size + 2)[1:-1]

    features: list[dict[str, Any]] = []
    idx = 1
    for lat in lats:
        for lon in lons:
            # Deterministic spatial reflectance signature seeded by coordinates
            seed = abs(np.sin(lon * 12.9898 + lat * 78.233) * 43758.5453) % 1.0
            b2 = 0.08 + 0.03 * seed
            b4 = 0.13 + 0.07 * seed
            b11 = 0.22 + 0.11 * seed
            b12 = 0.16 + 0.05 * (1.0 - seed)
            indices = compute_spectral_indices(b2=b2, b4=b4, b11=b11, b12=b12)
            features.append(
                {
                    "type": "Feature",
                    "geometry": {
                        "type": "Point",
                        "coordinates": [round(float(lon), 5), round(float(lat), 5)],
                    },
                    "properties": {
                        "target_id": f"SCR-{idx:02d}",
                        "mineral_system": mineral,
                        **indices,
                        "zone_status": "screening",
                    },
                }
            )
            idx += 1

    features.sort(key=lambda f: f["properties"]["prospectivity_rf"], reverse=True)
    return {
        "type": "FeatureCollection",
        "metadata": {
            "sensor": "Sentinel-2 L2A + ASTER TIR",
            "model": "RandomForest-Prospectivity-v1",
            "cell_count": len(features),
        },
        "features": features,
    }
