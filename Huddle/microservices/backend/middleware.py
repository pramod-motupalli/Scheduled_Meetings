import json
import logging
import time
import uuid

logger = logging.getLogger("huddle.request")


class RequestCorrelationMiddleware:
    """Propagates X-Request-ID and emits structured JSON request logs without secrets."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request_id = request.headers.get("X-Request-ID") or str(uuid.uuid4())
        request.request_id = request_id
        start = time.monotonic()

        response = self.get_response(request)
        duration_ms = round((time.monotonic() - start) * 1000, 2)
        response["X-Request-ID"] = request_id

        product = getattr(request, "api_key_product", None)
        raw_key = getattr(request, "raw_api_key", None)
        masked_key = f"***{raw_key[-4:]}" if raw_key and len(raw_key) >= 4 else None

        logger.info(
            json.dumps(
                {
                    "service": "meeting-service",
                    "request_id": request_id,
                    "method": request.method,
                    "path": request.path,
                    "status_code": response.status_code,
                    "duration_ms": duration_ms,
                    "product_id": str(product.id) if product else None,
                    "api_key_tail": masked_key,
                }
            )
        )
        return response
