import hashlib
import hmac
import json
import logging
import requests
from celery import shared_task
from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=3, default_retry_delay=30)
def send_meeting_invitation_email(self, subject: str, message: str, recipient_list: list[str]):
    """Send meeting invitation emails asynchronously via Celery."""
    if not recipient_list:
        return
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=recipient_list,
            fail_silently=False,
        )
    except Exception as exc:
        logger.warning("Retrying invitation email delivery: %s", exc)
        raise self.retry(exc=exc)


@shared_task(bind=True, max_retries=4, default_retry_delay=15)
def dispatch_product_webhook(self, webhook_url: str, event: str, payload: dict):
    """Deliver signed webhook events to a tenant Product's webhook_url."""
    if not webhook_url:
        return
    body = json.dumps({"event": event, "data": payload}, sort_keys=True)
    secret = getattr(settings, "API_KEY_HMAC_SECRET", None) or settings.SECRET_KEY
    signature = hmac.new(secret.encode("utf-8"), body.encode("utf-8"), hashlib.sha256).hexdigest()

    try:
        resp = requests.post(
            webhook_url,
            data=body,
            headers={
                "Content-Type": "application/json",
                "X-Huddle-Event": event,
                "X-Huddle-Signature": f"sha256={signature}",
            },
            timeout=10,
        )
        resp.raise_for_status()
    except Exception as exc:
        logger.warning("Webhook delivery failed for %s (%s): %s", event, webhook_url, exc)
        raise self.retry(exc=exc)
