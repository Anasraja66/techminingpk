import logging
import smtplib
from email.message import EmailMessage

from app.core.config import settings

logger = logging.getLogger(__name__)


def send_lead_notification(to_email: str, subject: str, body: str) -> None:
    """
    Send lead notification email via Hostinger SMTP.
    Skips silently when SMTP_PASSWORD is not configured so local/dev stays non-blocking.
    """
    if not settings.smtp_password or not settings.smtp_user:
        logger.info("SMTP_PASSWORD not set; skipping email to %s (%s)", to_email, subject)
        return

    msg = EmailMessage()
    msg["From"] = settings.smtp_user
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.set_content(body)

    try:
        if settings.smtp_port == 465:
            with smtplib.SMTP_SSL(settings.smtp_host, settings.smtp_port, timeout=15) as server:
                server.login(settings.smtp_user, settings.smtp_password)
                server.send_message(msg)
        else:
            with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as server:
                server.starttls()
                server.login(settings.smtp_user, settings.smtp_password)
                server.send_message(msg)
    except Exception as exc:
        logger.warning("Failed to send lead email to %s: %s", to_email, exc)
