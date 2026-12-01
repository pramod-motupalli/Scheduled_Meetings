from django.contrib import admin
from django.db import connection
from django.http import JsonResponse
from django.urls import include, path
from authentication.jwks_views import JWKSView


def api_root(request):
    return JsonResponse({
        'service': 'auth-service',
        'version': '1.0',
        'endpoints': [
            '/admin/',
            '/api/auth/login/',
            '/api/auth/register/',
            '/api/auth/logout/',
            '/api/auth/user/',
            '/.well-known/jwks.json',
            '/health/live/',
            '/health/ready/',
        ]
    })


def health_live(request):
    return JsonResponse({'status': 'ok', 'service': 'auth-service'})


def health_ready(request):
    try:
        with connection.cursor() as cursor:
            cursor.execute('SELECT 1')
        return JsonResponse({'status': 'ready', 'service': 'auth-service', 'database': 'ok'})
    except Exception as exc:
        return JsonResponse(
            {'status': 'unready', 'service': 'auth-service', 'error': str(exc)},
            status=503,
        )


urlpatterns = [
    path('', api_root, name='api_root'),
    path('admin/', admin.site.urls),
    path('api/auth/', include('authentication.urls')),
    path('.well-known/jwks.json', JWKSView.as_view(), name='jwks'),
    path('health/live/', health_live, name='health_live'),
    path('health/ready/', health_ready, name='health_ready'),
]
