from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.models import DrillHole, EquipmentAsset
from app.db.session import get_db

router = APIRouter(prefix="/geosuite", tags=["GeoSuite"])

DEFAULT_DRILL_HOLES = [
    {
        "hole_id": "DH-CHG-01",
        "target_id": "CHG-04",
        "hub": "Chagai",
        "lon": 64.421,
        "lat": 28.983,
        "depth_m": 240.0,
        "azimuth_deg": 135.0,
        "dip_deg": -60.0,
        "sample_id": "SMP-CHG-104",
        "assay_result": "0.62% Cu, 0.34 g/t Au (18–46m)",
        "qa_status": "Verified",
    },
    {
        "hole_id": "DH-CHG-02",
        "target_id": "CHG-07",
        "hub": "Chagai",
        "lon": 64.118,
        "lat": 29.104,
        "depth_m": 185.0,
        "azimuth_deg": 90.0,
        "dip_deg": -55.0,
        "sample_id": "SMP-CHG-118",
        "assay_result": "0.49% Cu, 0.21 g/t Au (12–34m)",
        "qa_status": "Verified",
    },
    {
        "hole_id": "DH-MBG-01",
        "target_id": "MBG-01",
        "hub": "Muslim Bagh",
        "lon": 67.742,
        "lat": 30.831,
        "depth_m": 110.0,
        "azimuth_deg": 45.0,
        "dip_deg": -70.0,
        "sample_id": "SMP-MBG-022",
        "assay_result": "44.2% Cr2O3 (8–19m)",
        "qa_status": "Lab Pending",
    },
]

DEFAULT_EQUIPMENT = [
    {
        "asset_code": "CR-001",
        "name": "Primary Jaw Crusher",
        "category": "Crushing Plant",
        "site_area": "Processing Pad A",
        "status": "Operational",
        "fuel_l_per_hr": 42.5,
        "linked_spares": 3,
        "last_service": "2026-10-03",
    },
    {
        "asset_code": "EX-104",
        "name": "Hydraulic Excavator 45T",
        "category": "Loading Fleet",
        "site_area": "Pit Bench 2",
        "status": "Operational",
        "fuel_l_per_hr": 36.0,
        "linked_spares": 5,
        "last_service": "2026-11-12",
    },
    {
        "asset_code": "HT-208",
        "name": "Dump Truck 40T",
        "category": "Haulage Fleet",
        "site_area": "Pit-to-Weighbridge",
        "status": "Fuel Alert",
        "fuel_l_per_hr": 29.8,
        "linked_spares": 4,
        "last_service": "2026-10-28",
    },
    {
        "asset_code": "WB-01",
        "name": "Digital Pit Weighbridge",
        "category": "Dispatch Gate",
        "site_area": "Main Gate",
        "status": "Operational",
        "fuel_l_per_hr": 0.0,
        "linked_spares": 2,
        "last_service": "2026-11-01",
    },
]


def seed_geosuite_demo_data(db: Session) -> None:
    """Seed Discovery drill holes and Post-Discovery equipment assets if empty."""
    if db.query(DrillHole).first() is None:
        for row in DEFAULT_DRILL_HOLES:
            db.add(DrillHole(**row))
    if db.query(EquipmentAsset).first() is None:
        for row in DEFAULT_EQUIPMENT:
            db.add(EquipmentAsset(**row))
    db.commit()


@router.get("/drill-holes")
def list_drill_holes(db: Session = Depends(get_db)):
    """Return Discovery & Validation drill holes and lab assay records."""
    rows = db.query(DrillHole).order_by(DrillHole.id.asc()).all()
    return {
        "count": len(rows),
        "items": [
            {
                "hole_id": r.hole_id,
                "target_id": r.target_id,
                "hub": r.hub,
                "lon": r.lon,
                "lat": r.lat,
                "depth_m": r.depth_m,
                "azimuth_deg": r.azimuth_deg,
                "dip_deg": r.dip_deg,
                "sample_id": r.sample_id,
                "assay_result": r.assay_result,
                "qa_status": r.qa_status,
            }
            for r in rows
        ],
    }


@router.get("/equipment")
def list_equipment(db: Session = Depends(get_db)):
    """Return Post-Discovery mine equipment profiles."""
    rows = db.query(EquipmentAsset).order_by(EquipmentAsset.id.asc()).all()
    return {
        "count": len(rows),
        "items": [
            {
                "asset_code": r.asset_code,
                "name": r.name,
                "category": r.category,
                "site_area": r.site_area,
                "status": r.status,
                "fuel_l_per_hr": r.fuel_l_per_hr,
                "linked_spares": r.linked_spares,
                "last_service": r.last_service,
            }
            for r in rows
        ],
    }
