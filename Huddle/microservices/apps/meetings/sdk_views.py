from django.conf import settings
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from backend.jwt_utils import mint_sdk_session_token
from .livekit_utils import generate_join_token
from .MeetingViews import get_meeting_by_identifier
from .models import MeetingParticipant, User
from .permissions import HasPublicAPIKey, HasSecretAPIKey


def _resolve_sdk_user(product, jwt_user) -> User:
    ext_id = getattr(jwt_user, "external_user_id", "") or getattr(jwt_user, "user_id", "") or jwt_user.email
    user, _ = User.objects.get_or_create(
        product=product,
        external_user_id=str(ext_id),
        defaults={
            "email": jwt_user.email,
            "name": jwt_user.name or jwt_user.username,
            "role": getattr(jwt_user, "role", "participant") or "participant",
        },
    )
    return user


class SdkSessionView(APIView):
    """
    Server-to-server endpoint (authenticated with X-Api-Secret: sk_...)
    Upserts the host's user under this Product and mints a short-lived SDK Session JWT.
    """

    authentication_classes = []
    permission_classes = [HasSecretAPIKey]

    def post(self, request):
        product = request._request.api_key_product
        data = request.data or {}

        external_user_id = str(data.get("external_user_id") or "").strip()
        email = str(data.get("email") or "").strip()
        name = str(data.get("name") or "").strip()
        avatar_url = str(data.get("avatar_url") or "").strip()
        role = str(data.get("role") or "participant").strip()
        meeting_code = str(data.get("meeting_code") or "").strip()
        ttl_seconds = data.get("ttl_seconds", 900)

        if not external_user_id or not email:
            return Response(
                {"error": "external_user_id and email are required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user, created = User.objects.update_or_create(
            product=product,
            external_user_id=external_user_id,
            defaults={
                "email": email,
                "name": name or email.split("@")[0],
                "avatar_url": avatar_url or None,
                "role": role,
                "is_active": True,
            },
        )

        if meeting_code:
            meeting = get_meeting_by_identifier(meeting_code)
            if meeting and meeting.product_id == product.id:
                MeetingParticipant.objects.get_or_create(
                    meeting=meeting,
                    user=user,
                    defaults={
                        "role": role,
                        "invitation_status": "accepted",
                    },
                )

        token_data = mint_sdk_session_token(
            product_id=str(product.id),
            user_id=str(user.id),
            external_user_id=user.external_user_id,
            email=user.email,
            name=user.name,
            role=user.role,
            meeting_code=meeting_code,
            ttl_seconds=ttl_seconds,
        )

        return Response(
            {
                **token_data,
                "user": {
                    "id": str(user.id),
                    "external_user_id": user.external_user_id,
                    "email": user.email,
                    "name": user.name,
                    "role": user.role,
                    "created": created,
                },
            },
            status=status.HTTP_200_OK,
        )


class SdkSessionRefreshView(APIView):
    """Refreshes a short-lived SDK Session JWT using X-Api-Key (pk_...) + current Bearer token."""

    permission_classes = [HasPublicAPIKey, IsAuthenticated]

    def post(self, request):
        product = request._request.api_key_product
        user = _resolve_sdk_user(product, request.user)
        meeting_code = (request.data or {}).get("meeting_code") or getattr(request.user, "claims", {}).get("meeting_code", "")

        token_data = mint_sdk_session_token(
            product_id=str(product.id),
            user_id=str(user.id),
            external_user_id=user.external_user_id,
            email=user.email,
            name=user.name,
            role=user.role,
            meeting_code=meeting_code,
        )
        return Response(token_data, status=status.HTTP_200_OK)


class SdkMeetingJoinView(APIView):
    """
    Client SDK endpoint (X-Api-Key: pk_... + Origin check + Bearer <session_token>).
    Returns meeting metadata, LiveKit SFU token, and WebSocket URL for the embeddable widget.
    """

    permission_classes = [HasPublicAPIKey, IsAuthenticated]

    def get(self, request, meeting_id):
        product = request._request.api_key_product
        meeting = get_meeting_by_identifier(meeting_id)
        if not meeting or meeting.product_id != product.id:
            return Response({"error": "Meeting not found"}, status=status.HTTP_404_NOT_FOUND)

        if meeting.status == "completed":
            return Response(
                {"error": "This meeting has ended and cannot be joined again"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = _resolve_sdk_user(product, request.user)
        participant, _ = MeetingParticipant.objects.get_or_create(
            meeting=meeting,
            user=user,
            defaults={"role": user.role or "speaker", "invitation_status": "accepted"},
        )

        lk_role = "host" if participant.role == "host" or meeting.created_by_user_id == user.id else "speaker"
        livekit_token = generate_join_token(
            room_name=meeting.meeting_code,
            identity=str(user.id),
            name=user.name,
            role=lk_role,
        )

        return Response(
            {
                "meeting": {
                    "id": str(meeting.id),
                    "title": meeting.title,
                    "description": meeting.description,
                    "meeting_code": meeting.meeting_code,
                    "status": meeting.status,
                    "is_waiting_room_enabled": meeting.is_waiting_room_enabled,
                },
                "user": {
                    "id": str(user.id),
                    "external_user_id": user.external_user_id,
                    "email": user.email,
                    "name": user.name,
                    "role": lk_role,
                },
                "livekit_url": getattr(settings, "LIVEKIT_URL", "ws://localhost:7880"),
                "livekit_token": livekit_token,
            },
            status=status.HTTP_200_OK,
        )
