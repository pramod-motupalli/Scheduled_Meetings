import secrets
from django.contrib.auth import get_user_model, authenticate
from django.contrib.auth.tokens import default_token_generator
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes
from django.core.mail import send_mail
from django.conf import settings
from rest_framework import status
from rest_framework.views import APIView
from rest_framework.generics import RetrieveUpdateAPIView, CreateAPIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import (
    UserSerializer,
    RegisterSerializer,
    PasswordResetSerializer,
    PasswordResetConfirmSerializer
)

User = get_user_model()

class LoginView(APIView):
    authentication_classes = []
    permission_classes = (AllowAny,)

    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")

        user = authenticate(request, username=email, password=password)
        if not user:
            return Response({"detail": "Invalid credentials."}, status=status.HTTP_400_BAD_REQUEST)

        refresh = RefreshToken.for_user(user)
        refresh["email"] = user.email
        refresh["username"] = user.username
        refresh["name"] = user.name

        return Response({
            "token": str(refresh.access_token),
            "refresh": str(refresh),
            "user_id": user.id,
            "email": user.email,
            "username": user.username,
            "name": user.name
        }, status=status.HTTP_200_OK)


class RegisterView(CreateAPIView):
    authentication_classes = []
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = (AllowAny,)

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        user_data = UserSerializer(user).data

        refresh = RefreshToken.for_user(user)
        refresh["email"] = user.email
        refresh["username"] = user.username
        refresh["name"] = user.name

        return Response({
            "message": "User registered successfully.",
            "token": str(refresh.access_token),
            "refresh": str(refresh),
            "user_id": user.id,
            "email": user.email,
            "user": user_data
        }, status=status.HTTP_201_CREATED)


class LogoutView(APIView):
    permission_classes = (IsAuthenticated,)

    def post(self, request):
        # With API keys, logout is a local client action (clearing localStorage).
        # We can just return success.
        return Response({"message": "Successfully logged out."}, status=status.HTTP_200_OK)


class UserProfileView(RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = (IsAuthenticated,)

    def get_object(self):
        # request.user is populated by ApiKeyAuthentication
        return self.request.user


class UserListView(APIView):
    permission_classes = (IsAuthenticated,)

    def get(self, request):
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class PasswordResetRequestView(APIView):
    authentication_classes = []
    permission_classes = (AllowAny,)

    def post(self, request):
        serializer = PasswordResetSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data['email']
        user = User.objects.get(email=email)

        token = default_token_generator.make_token(user)
        uidb64 = urlsafe_base64_encode(force_bytes(user.pk))
        
        origin = request.headers.get('Origin', '')
        allowed_origins = getattr(settings, 'CORS_ALLOWED_ORIGINS', [])
        frontend_domain = origin if origin in allowed_origins else getattr(settings, 'FRONTEND_URL', 'http://localhost:3000')
        reset_link = f"{frontend_domain.rstrip('/')}/password-reset/confirm/{uidb64}/{token}/"

        subject = "Password Reset Request"
        message = f"Hello {user.name or user.username},\n\nYou requested a password reset. Click the link below to set a new password:\n\n{reset_link}"
        
        send_mail(
            subject,
            message,
            settings.DEFAULT_FROM_EMAIL,
            [email],
            fail_silently=True,
        )

        response_data = {
            "message": "Password reset email sent."
        }
        
        if settings.DEBUG:
            response_data.update({
                "uidb64": uidb64,
                "token": token,
                "reset_link": reset_link
            })

        return Response(response_data, status=status.HTTP_200_OK)


class PasswordResetConfirmView(APIView):
    authentication_classes = []
    permission_classes = (AllowAny,)

    def post(self, request):
        serializer = PasswordResetConfirmSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"message": "Password has been reset successfully."}, status=status.HTTP_200_OK)


class HuddleSdkTokenView(APIView):
    """
    Exchanges the authenticated host user for a short-lived Huddle SDK session_token
    using the server-only HUDDLE_SECRET_KEY (sk_...).
    """
    permission_classes = (IsAuthenticated,)

    def post(self, request):
        import requests as http_requests

        secret_key = getattr(settings, "HUDDLE_SECRET_KEY", "")
        ms_url = getattr(settings, "HUDDLE_MICROSERVICE_URL", "http://127.0.0.1:8000").rstrip("/")
        if not secret_key:
            return Response(
                {"detail": "HUDDLE_SECRET_KEY is not configured on host backend."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        user = request.user
        payload = {
            "external_user_id": str(user.id),
            "email": user.email,
            "name": getattr(user, "name", "") or user.username,
            "role": request.data.get("role", "participant"),
            "meeting_code": request.data.get("meeting_code", ""),
        }
        try:
            resp = http_requests.post(
                f"{ms_url}/api/v1/sdk/session/",
                json=payload,
                headers={"X-Api-Secret": secret_key, "Content-Type": "application/json"},
                timeout=5,
            )
            return Response(resp.json(), status=resp.status_code)
        except http_requests.RequestException as exc:
            return Response(
                {"detail": f"Failed to reach Huddle microservice: {exc}"},
                status=status.HTTP_502_BAD_GATEWAY,
            )
