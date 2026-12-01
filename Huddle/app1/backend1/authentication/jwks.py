import base64
import os
from functools import lru_cache
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from django.conf import settings


def _b64uint(val: int) -> str:
    raw = val.to_bytes((val.bit_length() + 7) // 8, "big")
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode("ascii")


def _normalize_pem(raw_pem: str) -> str:
    return raw_pem.replace("\\n", "\n").strip()


@lru_cache(maxsize=1)
def get_rsa_keypair():
    """
    Return (private_pem, public_pem) for RS256 JWT signing/verification.
    Uses JWT_PRIVATE_KEY / JWT_PUBLIC_KEY from environment if provided;
    otherwise generates an ephemeral 2048-bit RSA keypair for local dev.
    """
    priv_env = os.getenv("JWT_PRIVATE_KEY", "")
    pub_env = os.getenv("JWT_PUBLIC_KEY", "")

    if priv_env:
        private_pem = _normalize_pem(priv_env)
        private_key = serialization.load_pem_private_key(
            private_pem.encode("utf-8"), password=None
        )
        if pub_env:
            public_pem = _normalize_pem(pub_env)
        else:
            public_pem = private_key.public_key().public_bytes(
                encoding=serialization.Encoding.PEM,
                format=serialization.PublicFormat.SubjectPublicKeyInfo,
            ).decode("utf-8")
        return private_pem, public_pem

    private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    private_pem = private_key.private_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PrivateFormat.PKCS8,
        encryption_algorithm=serialization.NoEncryption(),
    ).decode("utf-8")
    public_pem = private_key.public_key().public_bytes(
        encoding=serialization.Encoding.PEM,
        format=serialization.PublicFormat.SubjectPublicKeyInfo,
    ).decode("utf-8")
    return private_pem, public_pem


def get_jwks_payload() -> dict:
    _, public_pem = get_rsa_keypair()
    public_key = serialization.load_pem_public_key(public_pem.encode("utf-8"))
    numbers = public_key.public_numbers()
    kid = getattr(settings, "JWT_KEY_ID", "huddle-auth-1")
    return {
        "keys": [
            {
                "kty": "RSA",
                "use": "sig",
                "alg": "RS256",
                "kid": kid,
                "n": _b64uint(numbers.n),
                "e": _b64uint(numbers.e),
            }
        ]
    }
