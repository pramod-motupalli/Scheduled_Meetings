from django.contrib import admin
from django.core.cache import cache
from django.db import connection
from django.http import JsonResponse
from django.urls import include, path
from drf_yasg import openapi
from drf_yasg.views import get_schema_view
from rest_framework import permissions


schema_view = get_schema_view(
    openapi.Info(
        title="Huddle Meeting & Realtime Microservice API",
        default_version="v1",
        description="Multi-tenant meeting, LiveKit, and realtime signaling service.",
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
    authentication_classes=(),
)


def home(request):
    return JsonResponse({"service": "meeting-service", "status": "running", "version": "v1"})


def health_live(request):
    return JsonResponse({"status": "ok", "service": "meeting-service"})


def health_ready(request):
    checks = {}
    healthy = True
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        checks["database"] = "ok"
    except Exception as exc:
        checks["database"] = str(exc)
        healthy = False

    try:
        cache.set("health_probe", "1", timeout=5)
        checks["cache"] = "ok" if cache.get("health_probe") == "1" else "read_mismatch"
    except Exception as exc:
        checks["cache"] = str(exc)
        healthy = False

    return JsonResponse(
        {"status": "ready" if healthy else "unready", "service": "meeting-service", "checks": checks},
        status=200 if healthy else 503,
    )


urlpatterns = [
    path("", home, name="home"),
    path("admin/", admin.site.urls),
    path("api/v1/", include("apps.meetings.urls")),
    path("api/", include("apps.meetings.urls")),
    path("api/schema/", schema_view.without_ui(cache_timeout=0), name="schema-json"),
    path("api/docs/", schema_view.with_ui("swagger", cache_timeout=0), name="schema-swagger-ui"),
    path("health/live/", health_live, name="health_live"),
    path("health/ready/", health_ready, name="health_ready"),
]
