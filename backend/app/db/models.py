from datetime import datetime, timezone

from sqlalchemy import DateTime, Float, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class AuditRequest(Base):
    """Concession Area Audit or Mineral Intelligence Pilot request."""

    __tablename__ = "audit_requests"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    country: Mapped[str] = mapped_column(String(120), nullable=False)
    concession: Mapped[str] = mapped_column(String(255), nullable=False)
    mineral: Mapped[str] = mapped_column(String(120), nullable=False)
    contact: Mapped[str] = mapped_column(String(255), nullable=False)
    notes: Mapped[str] = mapped_column(Text, default="", nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)


class PartnerRequest(Base):
    """Partner / API early-access request."""

    __tablename__ = "partner_requests"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    company: Mapped[str] = mapped_column(String(200), nullable=False)
    use_case: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)


class AnomalyTarget(Base):
    """Ranked mineral prospectivity zone / satellite anomaly target."""

    __tablename__ = "anomaly_targets"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    aoi: Mapped[str] = mapped_column(String(80), index=True, nullable=False)
    target_id: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    lon: Mapped[float] = mapped_column(Float, nullable=False)
    lat: Mapped[float] = mapped_column(Float, nullable=False)
    mineral_system: Mapped[str] = mapped_column(String(120), nullable=False)
    swir_ratio_b11_b12: Mapped[float] = mapped_column(Float, nullable=False)
    iron_oxide_b4_b2: Mapped[float] = mapped_column(Float, nullable=False)
    gossan_b11_b4: Mapped[float] = mapped_column(Float, nullable=False)
    prospectivity_rf: Mapped[float] = mapped_column(Float, nullable=False)
    zone_status: Mapped[str] = mapped_column(String(40), default="reviewed", nullable=False)
    geologist_note: Mapped[str] = mapped_column(Text, default="", nullable=False)


class DrillHole(Base):
    """Discovery & Validation: drill-hole collar, depth, and latest lab assay summary."""

    __tablename__ = "drill_holes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    hole_id: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    target_id: Mapped[str] = mapped_column(String(40), index=True, nullable=False)
    hub: Mapped[str] = mapped_column(String(80), nullable=False)
    lon: Mapped[float] = mapped_column(Float, nullable=False)
    lat: Mapped[float] = mapped_column(Float, nullable=False)
    depth_m: Mapped[float] = mapped_column(Float, nullable=False)
    azimuth_deg: Mapped[float] = mapped_column(Float, nullable=False)
    dip_deg: Mapped[float] = mapped_column(Float, nullable=False)
    sample_id: Mapped[str] = mapped_column(String(60), nullable=False)
    assay_result: Mapped[str] = mapped_column(String(120), nullable=False)
    qa_status: Mapped[str] = mapped_column(String(40), default="Verified", nullable=False)


class EquipmentAsset(Base):
    """Post-Discovery Operations: mine equipment profile, fuel, and maintenance status."""

    __tablename__ = "equipment_assets"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    asset_code: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    category: Mapped[str] = mapped_column(String(80), nullable=False)
    site_area: Mapped[str] = mapped_column(String(120), nullable=False)
    status: Mapped[str] = mapped_column(String(40), default="Operational", nullable=False)
    fuel_l_per_hr: Mapped[float] = mapped_column(Float, nullable=False)
    linked_spares: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    last_service: Mapped[str] = mapped_column(String(40), nullable=False)
