from fastapi import APIRouter, BackgroundTasks, Depends, status
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.models import AuditRequest, PartnerRequest
from app.db.session import get_db
from app.services.email import send_lead_notification

router = APIRouter(tags=["Leads"])


class AuditRequestIn(BaseModel):
    name: str = Field(..., min_length=2, max_length=200)
    country: str = Field(..., min_length=2, max_length=120)
    concession: str = Field(..., min_length=2, max_length=255)
    mineral: str = Field(..., min_length=2, max_length=120)
    contact: str = Field(..., min_length=3, max_length=255)
    notes: str = Field(default="", max_length=2000)


class PartnerRequestIn(BaseModel):
    name: str = Field(..., min_length=2, max_length=200)
    company: str = Field(..., min_length=2, max_length=200)
    use_case: str = Field(..., min_length=2, max_length=120)
    email: EmailStr


@router.post("/audit-requests", status_code=status.HTTP_201_CREATED)
def create_audit_request(
    payload: AuditRequestIn,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """Persist an Area Audit or Pilot request and notify info@techminingglobal.com."""
    record = AuditRequest(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)

    body = (
        f"New Area Audit / Custom Pilot Request (#{record.id})\n\n"
        f"Name: {record.name}\n"
        f"Country: {record.country}\n"
        f"Concession / Area: {record.concession}\n"
        f"Mineral: {record.mineral}\n"
        f"Contact: {record.contact}\n"
        f"Notes: {record.notes or 'N/A'}\n"
    )
    background_tasks.add_task(
        send_lead_notification,
        settings.notify_email_info,
        f"[TechMining Global] New Area Audit Request — {record.name} ({record.country})",
        body,
    )
    return {"ok": True, "id": record.id}


@router.post("/partner-requests", status_code=status.HTTP_201_CREATED)
def create_partner_request(
    payload: PartnerRequestIn,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """Persist a Partner API early-access request and notify partner@techminingglobal.com."""
    record = PartnerRequest(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)

    body = (
        f"New Partner / API Access Request (#{record.id})\n\n"
        f"Name: {record.name}\n"
        f"Company: {record.company}\n"
        f"Use Case: {record.use_case}\n"
        f"Email: {record.email}\n"
    )
    background_tasks.add_task(
        send_lead_notification,
        settings.notify_email_partner,
        f"[TechMining Global] New Partner Request — {record.company}",
        body,
    )
    return {"ok": True, "id": record.id}
