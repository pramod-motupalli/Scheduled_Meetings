from dataclasses import dataclass, field
from rest_framework import authentication
from backend.jwt_utils import decode_auth_jwt


@dataclass
class AuthenticatedJWTUser:
    """Stateless principal representing an authenticated user from auth-service."""

    email: str
    username: str
    name: str = ""
    user_id: str = ""
    claims: dict = field(default_factory=dict)

    @property
    def is_authenticated(self) -> bool:
        return True

    @property
    def is_anonymous(self) -> bool:
        return False

    @property
    def is_active(self) -> bool:
        return True

    @property
    def pk(self):
        return self.user_id or self.email

    @property
    def id(self):
        return self.pk

    def __str__(self) -> str:
        return self.email


class MicroserviceJWTAuthentication(authentication.BaseAuthentication):
    """Validates Bearer JWTs issued by auth-service without DB user coupling."""

    def authenticate(self, request):
        auth_header = request.headers.get("Authorization")
        if not auth_header or not auth_header.startswith("Bearer "):
            return None

        token = auth_header.split(" ", 1)[1].strip()
        payload = decode_auth_jwt(token)
        if not payload:
            return None

        email = payload.get("email")
        if not email:
            return None

        username = payload.get("username") or email.split("@")[0]
        name = payload.get("name") or username
        user_id = str(payload.get("user_id") or payload.get("sub") or "")

        user = AuthenticatedJWTUser(
            email=email,
            username=username,
            name=name,
            user_id=user_id,
            claims=payload,
        )
        return (user, token)


# Backwards-compatible alias
ApiKeyAuthentication = MicroserviceJWTAuthentication
