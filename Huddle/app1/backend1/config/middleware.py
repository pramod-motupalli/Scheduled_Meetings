import json
import logging
import time
import uuid

logger = logging.getLogger("huddle.request")


class RequestCorrelationMiddleware:
    """Propagates X-Request-ID and emits structured JSON request logs."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request_id = request.headers.get("X-Request-ID") or str(uuid.uuid4())
        request.request_id = request_id
        start = time.monotonic()

        response = self.get_response(request)
        duration_ms = round((time.monotonic() - start) * 1000, 2)
        response["X-Request-ID"] = request_id

        logger.info(
            json.dumps(
                {
                    "service": "auth-service",
                    "request_id": request_id,
                    "method": request.method,
                    "path": request.path,
                    "status_code": response.status_code,
                    "duration_ms": duration_ms,
                }
            )
        )
        return response
