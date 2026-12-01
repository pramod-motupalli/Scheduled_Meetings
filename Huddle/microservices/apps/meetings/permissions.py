from urllib.parse import urlparse

from django.contrib.auth.hashers import check_password
from django.core.cache import cache
from django.utils import timezone
from rest_framework import permissions
from rest_framework.exceptions import AuthenticationFailed, PermissionDenied

from .models import Product, ProductApiKey


def _extract_request_origin(request) -> str:
    origin = (request.headers.get("Origin") or "").strip().rstrip("/")
    if origin:
        return origin
    referer = (request.headers.get("Referer") or "").strip()
    if referer:
        parsed = urlparse(referer)
        if parsed.scheme and parsed.netloc:
            return f"{parsed.scheme}://{parsed.netloc}"
    return ""


def _resolve_api_key(raw_api_key: str, cache_ttl: int = 300) -> ProductApiKey:
    lookup_hash = ProductApiKey.compute_lookup_hash(raw_api_key)
    cache_key = f"api_key_lookup:{lookup_hash}"
    cached_id = cache.get(cache_key)

    valid_api_key_obj = None
    if cached_id:
        valid_api_key_obj = (
            ProductApiKey.objects.select_related("product")
            .filter(id=cached_id, is_active=True)
            .first()
        )

    if not valid_api_key_obj:
        valid_api_key_obj = (
            ProductApiKey.objects.select_related("product")
            .filter(is_active=True, key_lookup_hash=lookup_hash)
            .first()
        )

    # Backwards-compatible fallback for legacy rows missing key_lookup_hash
    if not valid_api_key_obj:
        for candidate in ProductApiKey.objects.select_related("product").filter(
            is_active=True, key_lookup_hash=""
        ):
            if check_password(raw_api_key, candidate.api_key_hash):
                candidate.key_lookup_hash = lookup_hash
                candidate.key_prefix = raw_api_key[:8]
                candidate.save(update_fields=["key_lookup_hash", "key_prefix"])
                valid_api_key_obj = candidate
                break

    if not valid_api_key_obj:
        raise AuthenticationFailed("Invalid API Key")

    if valid_api_key_obj.expires_at and valid_api_key_obj.expires_at <= timezone.now():
        cache.delete(cache_key)
        raise AuthenticationFailed("API Key has expired")

    if valid_api_key_obj.product.status != "active":
        raise AuthenticationFailed("Product is inactive")

    cache.set(cache_key, str(valid_api_key_obj.id), timeout=cache_ttl)
    return valid_api_key_obj


def _bind_key_to_request(request, api_key_obj: ProductApiKey, raw_api_key: str):
    underlying = request._request
    underlying.api_key_obj = api_key_obj
    underlying.api_key_product = api_key_obj.product
    underlying.raw_api_key = raw_api_key


def _verify_sdk_token_tenant_binding(request, api_key_obj: ProductApiKey):
    user = getattr(request, "user", None)
    token_product_id = getattr(user, "product_id", "") if user else ""
    if token_product_id and str(api_key_obj.product_id) != str(token_product_id):
        raise PermissionDenied("Session token does not belong to this API key's product")


def _resolve_product_from_sdk_token(request):
    user = getattr(request, "user", None)
    product_id = getattr(user, "product_id", "") if user and getattr(user, "is_authenticated", False) else ""
    if not product_id:
        return None
    cache_key = f"sdk_product:{product_id}"
    product = cache.get(cache_key)
    if product is None:
        product = Product.objects.filter(id=product_id, status="active").first()
        if product:
            cache.set(cache_key, product, timeout=300)
    return product


class HasAPIKey(permissions.BasePermission):
    """
    Validates X-Api-Secret / X-Api-Key via O(1) HMAC lookup + Redis cache,
    or falls back to a verified SDK session token's tenant binding (minted via sk_).
    """

    CACHE_TTL_SECONDS = 300

    def has_permission(self, request, view):
        raw_api_key = request.headers.get("X-Api-Secret") or request.headers.get("X-Api-Key")
        if raw_api_key:
            valid_api_key_obj = _resolve_api_key(raw_api_key, self.CACHE_TTL_SECONDS)
            _verify_sdk_token_tenant_binding(request, valid_api_key_obj)
            _bind_key_to_request(request, valid_api_key_obj, raw_api_key)
            return True

        product = _resolve_product_from_sdk_token(request)
        if product:
            underlying = request._request
            underlying.api_key_obj = None
            underlying.api_key_product = product
            underlying.raw_api_key = ""
            return True

        raise AuthenticationFailed("X-Api-Secret, X-Api-Key, or valid SDK session token is required")


class HasSecretAPIKey(permissions.BasePermission):
    """
    Server-to-server permission requiring a secret key (`sk_...`) via X-Api-Secret or X-Api-Key.
    """

    CACHE_TTL_SECONDS = 300

    def has_permission(self, request, view):
        raw_key = request.headers.get("X-Api-Secret") or request.headers.get("X-Api-Key")
        if not raw_key:
            raise AuthenticationFailed("X-Api-Secret header is required")

        api_key_obj = _resolve_api_key(raw_key, self.CACHE_TTL_SECONDS)
        if api_key_obj.key_type != ProductApiKey.KEY_TYPE_SECRET:
            raise PermissionDenied("Secret API key (sk_...) is required for this endpoint")

        _bind_key_to_request(request, api_key_obj, raw_key)
        return True


class HasPublicAPIKey(permissions.BasePermission):
    """
    Browser SDK permission requiring a public key (`pk_...`), Origin allowlist validation,
    and tenant-bound SDK session token if authenticated.
    """

    CACHE_TTL_SECONDS = 300

    def has_permission(self, request, view):
        raw_key = request.headers.get("X-Api-Key")
        if not raw_key:
            raise AuthenticationFailed("X-Api-Key header is required")

        api_key_obj = _resolve_api_key(raw_key, self.CACHE_TTL_SECONDS)
        if api_key_obj.key_type != ProductApiKey.KEY_TYPE_PUBLIC:
            raise PermissionDenied("Public API key (pk_...) is required for client SDK calls")

        allowed_origins = api_key_obj.product.allowed_origins or []
        if allowed_origins and "*" not in allowed_origins:
            origin = _extract_request_origin(request)
            normalized_allowed = [o.strip().rstrip("/") for o in allowed_origins if isinstance(o, str)]
            if not origin or origin not in normalized_allowed:
                raise PermissionDenied(f"Origin '{origin or 'missing'}' is not allowed for this public key")

        _verify_sdk_token_tenant_binding(request, api_key_obj)
        _bind_key_to_request(request, api_key_obj, raw_key)
        return True
