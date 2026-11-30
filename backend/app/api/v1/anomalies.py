from fastapi import APIRouter, Depends, Query
from fastapi.responses import Response
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.db.models import AnomalyTarget
from app.db.session import get_db
from app.services.audit_report import (
    generate_chagai_audit_pdf_bytes,
    generate_chagai_geojson,
    generate_chagai_kml,
)
from app.services.spectral import screen_concession_bbox, target_to_geojson_feature

router = APIRouter(tags=["Geospatial"])


class ScreenRequest(BaseModel):
    min_lon: float = Field(..., ge=-180, le=180)
    min_lat: float = Field(..., ge=-90, le=90)
    max_lon: float = Field(..., ge=-180, le=180)
    max_lat: float = Field(..., ge=-90, le=90)
    mineral: str = Field(default="Copper / Gold", max_length=120)
    grid_size: int = Field(default=3, ge=2, le=10)


@router.get("/anomalies")
def get_anomalies(
    aoi: str | None = Query(default=None, description="Area of interest slug, e.g. chagai"),
    db: Session = Depends(get_db),
):
    """Return mineral anomaly targets as a GeoJSON FeatureCollection."""
    query = db.query(AnomalyTarget)
    if aoi:
        query = query.filter(AnomalyTarget.aoi == aoi.strip().lower())

    targets = query.order_by(AnomalyTarget.prospectivity_rf.desc()).all()
    return {
        "type": "FeatureCollection",
        "features": [target_to_geojson_feature(t) for t in targets],
    }


@router.post("/screen")
def screen_concession(payload: ScreenRequest):
    """Run Sentinel-2 SWIR / ASTER spectral prospectivity screening for a bounding box."""
    return screen_concession_bbox(
        min_lon=payload.min_lon,
        min_lat=payload.min_lat,
        max_lon=payload.max_lon,
        max_lat=payload.max_lat,
        mineral=payload.mineral,
        grid_size=payload.grid_size,
    )


@router.get("/demo/chagai-audit.pdf")
def download_chagai_audit_pdf():
    """Download the Chagai Area Audit sample PDF report."""
    pdf_bytes = generate_chagai_audit_pdf_bytes()
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": 'inline; filename="Chagai_Area_Audit_Sample_TechMining.pdf"'},
    )


@router.get("/demo/chagai-audit.kml")
def download_chagai_audit_kml():
    """Download Google Earth / QGIS-ready KML for Chagai sample targets."""
    return Response(
        content=generate_chagai_kml(),
        media_type="application/vnd.google-earth.kml+xml",
        headers={"Content-Disposition": 'attachment; filename="Chagai_Reviewed_Zones_TechMining.kml"'},
    )


@router.get("/demo/chagai-audit.geojson")
def download_chagai_audit_geojson():
    """Download GeoJSON FeatureCollection for Chagai sample targets."""
    return generate_chagai_geojson()
