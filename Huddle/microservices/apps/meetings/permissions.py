from django.contrib.auth.hashers import check_password
from django.core.cache import cache
from django.utils import timezone
from rest_framework import permissions
from rest_framework.exceptions import AuthenticationFailed

from .models import ProductApiKey


class HasAPIKey(permissions.BasePermission):
    """
    Validates X-Api-Key via O(1) HMAC lookup + Redis cache (with legacy backfill).
    Verifies the key is active, unexpired, and belongs to an active Product.
    """

    CACHE_TTL_SECONDS = 300

    def has_permission(self, request, view):
        raw_api_key = request.headers.get("X-Api-Key")
        if not raw_api_key:
            raise AuthenticationFailed("X-Api-Key header is required")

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

        cache.set(cache_key, str(valid_api_key_obj.id), timeout=self.CACHE_TTL_SECONDS)

        underlying = request._request
        underlying.api_key_obj = valid_api_key_obj
        underlying.api_key_product = valid_api_key_obj.product
        underlying.raw_api_key = raw_api_key

        return True
