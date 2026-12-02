import os
import socket
import urllib.parse as urlparse
from pathlib import Path

from corsheaders.defaults import default_headers, default_methods
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / '.env', override=False)

DJANGO_ENV = os.getenv('DJANGO_ENV', 'local').lower()
IS_PRODUCTION = DJANGO_ENV == 'production'


def _env_bool(name: str, default: bool = False) -> bool:
    return os.getenv(name, str(default)).strip().lower() in ('true', '1', 'yes')


def _env_list(name: str, default: str = '') -> list[str]:
    return [item.strip() for item in os.getenv(name, default).split(',') if item.strip()]

# Core & Security

# DEBUG = False if IS_PRODUCTION else _env_bool('DEBUG', default=True)
DEBUG = True

SECRET_KEY = os.getenv('SECRET_KEY', '').strip()
if IS_PRODUCTION:
    if not SECRET_KEY or SECRET_KEY.startswith('django-insecure-') or SECRET_KEY == 'your-secret-key':
        raise ValueError("SECRET_KEY must be set to a strong, unique value in production.")

AUTH_JWT_SECRET = os.getenv('AUTH_JWT_SECRET')
AUTH_JWKS_URL = os.getenv('AUTH_JWKS_URL')
JWT_PUBLIC_KEY = os.getenv('JWT_PUBLIC_KEY')
API_KEY_HMAC_SECRET = os.getenv('API_KEY_HMAC_SECRET') or SECRET_KEY
SDK_JWT_SECRET = os.getenv('SDK_JWT_SECRET') 

if IS_PRODUCTION:
    ALLOWED_HOSTS = _env_list('ALLOWED_HOSTS')
    if not ALLOWED_HOSTS or '*' in ALLOWED_HOSTS:
        raise ValueError("ALLOWED_HOSTS must be explicitly configured without wildcards in production.")
else:
    ALLOWED_HOSTS = _env_list('ALLOWED_HOSTS', 'localhost,127.0.0.1,[::1]')

X_API_KEY = os.getenv('X_API_KEY')
VALID_API_KEYS = _env_list('VALID_API_KEYS')

# Production transport & header hardening
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = 'DENY'
SECURE_REFERRER_POLICY = 'strict-origin-when-cross-origin'
SESSION_COOKIE_HTTPONLY = True
SESSION_COOKIE_SAMESITE = 'Lax'
CSRF_COOKIE_SAMESITE = 'Lax'

if IS_PRODUCTION:
    SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
    SECURE_SSL_REDIRECT = _env_bool('SECURE_SSL_REDIRECT', default=True)
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_HSTS_SECONDS = int(os.getenv('SECURE_HSTS_SECONDS', 31536000))
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True


# Applications & Middleware

INSTALLED_APPS = [
    'daphne',
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'django_extensions',

    'rest_framework',
    'django_filters',
    'corsheaders',
    'channels',
    'drf_yasg',

    'apps.meetings',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'backend.middleware.RequestCorrelationMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'backend.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'backend.wsgi.application'
ASGI_APPLICATION = 'backend.asgi.application'


# Database

if IS_PRODUCTION:
    database_url = os.getenv('DATABASE_URL')
    if not database_url:
        raise ValueError("DATABASE_URL environment variable is required for production.")

    url = urlparse.urlparse(database_url)
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': url.path.lstrip('/'),
            'USER': url.username,
            'PASSWORD': url.password,
            'HOST': url.hostname,
            'PORT': url.port or 5432,
        }
    }
    query = urlparse.parse_qs(url.query)
    if 'sslmode' in query:
        DATABASES['default']['OPTIONS'] = {
            'sslmode': query['sslmode'][0],
        }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }

# Authentication & Password Validation

AUTHENTICATION_BACKENDS = [
    'apps.meetings.auth_backends.EmailOrUsernameModelBackend',
]

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LOGIN_REDIRECT_URL = '/api/super-admin/dashboard/'
LOGIN_URL = '/api/login/'

# Internationalization & Static Files

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Asia/Kolkata'
USE_I18N = True
USE_TZ = True

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# CORS & CSRF (Microservice Origin Allowlist)

FRONTEND_URL = os.getenv('FRONTEND_URL')

_default_dev_origins = 'http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173'

CORS_ALLOW_ALL_ORIGINS = False
CORS_ALLOW_CREDENTIALS = True
CORS_ALLOW_METHODS = list(default_methods)
CORS_ALLOW_HEADERS = list(default_headers) + ['x-api-key', 'x-api-secret']

CORS_ALLOWED_ORIGINS = _env_list('CORS_ALLOWED_ORIGINS', '' if IS_PRODUCTION else _default_dev_origins)
CSRF_TRUSTED_ORIGINS = _env_list('CSRF_TRUSTED_ORIGINS') or list(CORS_ALLOWED_ORIGINS)

# Django REST Framework

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'backend.authentication.ApiKeyAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        'apps.meetings.permissions.HasAPIKey',
    ),
    'DEFAULT_FILTER_BACKENDS': [
        'django_filters.rest_framework.DjangoFilterBackend',
    ],
}

if not DEBUG:
    REST_FRAMEWORK['DEFAULT_RENDERER_CLASSES'] = (
        'rest_framework.renderers.JSONRenderer',
    )

# Cache & Realtime Channels (Redis with local-dev in-memory fallback)

if os.getenv('REDIS_URL'):
    redis_url = os.getenv('REDIS_URL')
elif os.getenv('DOCKER_ENV'):
    redis_url = 'redis://redis-cache:6379/0'
else:
    redis_url = 'redis://127.0.0.1:6379/1'


def _is_redis_reachable(url: str) -> bool:
    try:
        parsed = urlparse.urlparse(url)
        host = parsed.hostname or '127.0.0.1'
        port = parsed.port or 6379
        with socket.create_connection((host, port), timeout=0.3):
            return True
    except OSError:
        return False


if _is_redis_reachable(redis_url):
    CACHES = {
        'default': {
            'BACKEND': 'django.core.cache.backends.redis.RedisCache',
            'LOCATION': redis_url,
            'OPTIONS': {
                'socket_timeout': 30,
                'socket_connect_timeout': 30,
                'retry_on_timeout': True,
                'protocol': 2,
            },
        }
    }
    CHANNEL_LAYERS = {
        'default': {
            'BACKEND': 'channels_redis.core.RedisChannelLayer',
            'CONFIG': {
                'hosts': [{
                    'address': redis_url,
                    'socket_timeout': 30,
                    'socket_connect_timeout': 30,
                    'retry_on_timeout': True,
                    'protocol': 2,
                }],
            },
        },
    }
else:
    if IS_PRODUCTION:
        raise RuntimeError(f"Redis is required in production but unreachable at {redis_url}")
    CACHES = {
        'default': {
            'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
            'LOCATION': 'unique-huddle-local',
        }
    }
    CHANNEL_LAYERS = {
        'default': {
            'BACKEND': 'channels.layers.InMemoryChannelLayer',
        },
    }

# Email

EMAIL_BACKEND = os.getenv(
    'EMAIL_BACKEND',
)
EMAIL_HOST = os.getenv('EMAIL_HOST')
EMAIL_PORT = int(os.getenv('EMAIL_PORT'))
EMAIL_USE_TLS = _env_bool('EMAIL_USE_TLS', default=True)
EMAIL_HOST_USER = os.getenv('EMAIL_HOST_USER')
EMAIL_HOST_PASSWORD = os.getenv('EMAIL_HOST_PASSWORD')
DEFAULT_FROM_EMAIL = os.getenv('DEFAULT_FROM_EMAIL')

# LiveKit & WebSocket

LIVEKIT_URL = os.getenv('LIVEKIT_URL')
LIVEKIT_API_KEY = os.getenv('LIVEKIT_API_KEY')
LIVEKIT_API_SECRET = os.getenv('LIVEKIT_API_SECRET')
WS_URL = os.getenv('WS_URL', '')


# Celery

CELERY_BROKER_URL = os.getenv('CELERY_BROKER_URL')
CELERY_RESULT_BACKEND = os.getenv('CELERY_RESULT_BACKEND')
CELERY_TASK_ALWAYS_EAGER = _env_bool('CELERY_TASK_ALWAYS_EAGER')
CELERY_TASK_EAGER_PROPAGATES = True
