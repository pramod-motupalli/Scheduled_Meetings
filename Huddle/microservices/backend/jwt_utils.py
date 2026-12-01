import base64
import hashlib
import hmac
import json
import time
import jwt
import requests
from django.conf import settings
from django.core.cache import cache


def base64url_encode(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("utf-8")


def base64url_decode(data):
    padding = "=" * (4 - len(data) % 4)
    return base64.urlsafe_b64decode(data + padding)


def encode_jwt(payload, secret_key):
    header = {"alg": "HS256", "typ": "JWT"}
    header_b64 = base64url_encode(json.dumps(header).encode("utf-8"))
    payload_b64 = base64url_encode(json.dumps(payload).encode("utf-8"))
    message = f"{header_b64}.{payload_b64}".encode("utf-8")
    signature = hmac.new(secret_key.encode("utf-8"), message, hashlib.sha256).digest()
    signature_b64 = base64url_encode(signature)
    return f"{header_b64}.{payload_b64}.{signature_b64}"


def decode_jwt(token, secret_key):
    try:
        parts = token.split(".")
        if len(parts) != 3:
            return None
        header_b64, payload_b64, signature_b64 = parts
        message = f"{header_b64}.{payload_b64}".encode("utf-8")
        expected_signature = hmac.new(
            secret_key.encode("utf-8"), message, hashlib.sha256
        ).digest()
        expected_signature_b64 = base64url_encode(expected_signature)
        if not hmac.compare_digest(signature_b64, expected_signature_b64):
            return None
        payload = json.loads(base64url_decode(payload_b64).decode("utf-8"))
        if "exp" in payload and payload["exp"] < time.time():
            return None
        return payload
    except Exception:
        return None


def _get_jwks_keys():
    jwks_url = getattr(settings, "AUTH_JWKS_URL", "")
    if not jwks_url:
        return []
    cached = cache.get("auth_service_jwks")
    if cached:
        return cached
    try:
        resp = requests.get(jwks_url, timeout=3)
        resp.raise_for_status()
        keys = resp.json().get("keys", [])
        if keys:
            cache.set("auth_service_jwks", keys, timeout=300)
        return keys
    except Exception:
        return []


def decode_auth_jwt(token):
    """
    Verify an incoming Bearer JWT from auth-service:
    1. RS256 via JWT_PUBLIC_KEY env var if set.
    2. RS256 via AUTH_JWKS_URL (/.well-known/jwks.json) with 5-min cache.
    3. Optional HS256 via explicit AUTH_JWT_SECRET (never settings.SECRET_KEY).
    """
    public_pem = getattr(settings, "JWT_PUBLIC_KEY", "")
    if public_pem:
        try:
            normalized = public_pem.replace("\\n", "\n").strip()
            return jwt.decode(token, normalized, algorithms=["RS256"])
        except Exception:
            return None

    jwks_keys = _get_jwks_keys()
    if jwks_keys:
        try:
            unverified_header = jwt.get_unverified_header(token)
            kid = unverified_header.get("kid")
            matching = [k for k in jwks_keys if not kid or k.get("kid") == kid]
            jwk_dict = matching[0] if matching else jwks_keys[0]
            key = jwt.PyJWK.from_dict(jwk_dict).key
            return jwt.decode(token, key, algorithms=["RS256"])
        except Exception:
            pass

    auth_hs_secret = getattr(settings, "AUTH_JWT_SECRET", "")
    if auth_hs_secret:
        return decode_jwt(token, auth_hs_secret)

    return None


def mint_sdk_session_token(
    product_id: str,
    user_id: str,
    external_user_id: str,
    email: str,
    name: str = "",
    role: str = "participant",
    meeting_code: str = "",
    ttl_seconds: int = 900,
) -> dict:
    """Mint a short-lived scoped JWT for the embeddable <script> SDK."""
    now = int(time.time())
    ttl = max(60, min(int(ttl_seconds), 3600))
    exp = now + ttl
    secret = getattr(settings, "SDK_JWT_SECRET", "") or settings.SECRET_KEY
    payload = {
        "iss": "huddle-ms",
        "aud": "huddle-sdk",
        "product_id": str(product_id),
        "sub": str(user_id),
        "user_id": str(user_id),
        "external_user_id": str(external_user_id),
        "email": email,
        "name": name or email.split("@")[0],
        "role": role or "participant",
        "meeting_code": meeting_code or "",
        "iat": now,
        "exp": exp,
    }
    token = encode_jwt(payload, secret)
    return {"session_token": token, "expires_at": exp, "expires_in": ttl}


def decode_sdk_session_token(token: str):
    """Verify an SDK session JWT minted by mint_sdk_session_token."""
    secret = getattr(settings, "SDK_JWT_SECRET", "") or settings.SECRET_KEY
    payload = decode_jwt(token, secret)
    if not payload:
        return None
    if payload.get("iss") != "huddle-ms" or payload.get("aud") != "huddle-sdk":
        return None
    if not payload.get("product_id") or not payload.get("email"):
        return None
    return payload
