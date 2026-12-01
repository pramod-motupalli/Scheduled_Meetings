import jwt
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from django.contrib.auth.hashers import make_password
from django.test import override_settings
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from apps.meetings.livekit_utils import generate_join_token
from apps.meetings.models import Meeting, Product, ProductApiKey, User
from backend.authentication import AuthenticatedJWTUser, MicroserviceJWTAuthentication


class LiveKitUnitTests(APITestCase):

    def setUp(self):
        self.product = Product.objects.create(
            name="Test Product",
            slug="test-product",
            status="active",
        )
        self.api_key_str = "test-livekit-api-key-12345"
        self.api_key_obj = ProductApiKey.objects.create(
            product=self.product,
            key_prefix=self.api_key_str[:8],
            key_lookup_hash=ProductApiKey.compute_lookup_hash(self.api_key_str),
            api_key_hash=make_password(self.api_key_str),
            environment="development",
            is_active=True,
        )
        self.host_user = User.objects.create(
            product=self.product,
            external_user_id="host_123",
            email="host@test.com",
            name="Test Host",
            role="host",
        )
        self.meeting = Meeting.objects.create(
            product=self.product,
            created_by_user=self.host_user,
            title="Test Voice Huddle",
            meeting_code="abc-defg-hij",
            status="scheduled",
            timezone="Asia/Kolkata",
        )
        self.client.force_authenticate(
            user=AuthenticatedJWTUser(
                email=self.host_user.email,
                username="testhost",
                name=self.host_user.name,
                user_id=str(self.host_user.id),
            )
        )

    def test_token_generation_grants(self):
        room_name = "test-room"
        identity = "user_abc"

        token_host = generate_join_token(room_name, identity, role="host")
        decoded_host = jwt.decode(token_host, "secret", algorithms=["HS256"])
        self.assertEqual(decoded_host["iss"], "devkey")
        self.assertEqual(decoded_host["sub"], identity)
        self.assertTrue(decoded_host["video"]["roomJoin"])
        self.assertTrue(decoded_host["video"]["canPublish"])
        self.assertTrue(decoded_host["video"]["roomAdmin"])

        token_listener = generate_join_token(room_name, identity, role="listener")
        decoded_listener = jwt.decode(token_listener, "secret", algorithms=["HS256"])
        self.assertTrue(decoded_listener["video"]["roomJoin"])
        self.assertFalse(decoded_listener["video"]["canPublish"])
        self.assertNotIn("roomAdmin", decoded_listener["video"])

    def test_token_generation_api(self):
        self.client.force_authenticate(
            user=AuthenticatedJWTUser(
                email="participant_999@test.com",
                username="alex_p",
                name="Alex Participant",
                user_id="participant_user_999",
            )
        )
        url = reverse("api_livekit_token")
        data = {
            "meeting_id": str(self.meeting.id),
            "user_id": "participant_user_999",
            "name": "Alex Participant",
            "role": "listener",
        }
        response = self.client.post(
            url, data, format="json", headers={"X-Api-Key": self.api_key_str}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("token", response.data)
        self.assertIn("url", response.data)
        self.assertEqual(response.data["room"], self.meeting.meeting_code)
        self.assertTrue(User.objects.filter(external_user_id="participant_user_999").exists())

    def test_moderation_api_validation(self):
        url = reverse("api_livekit_moderate")
        response = self.client.post(
            url, {}, format="json", headers={"X-Api-Key": self.api_key_str}
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_bulk_delete_meetings(self):
        meeting2 = Meeting.objects.create(
            product=self.product,
            created_by_user=self.host_user,
            title="Second Voice Huddle",
            meeting_code="xyz-defg-hij",
            status="scheduled",
            timezone="Asia/Kolkata",
        )
        url = reverse("api_list_meetings")
        data = {"meeting_ids": [str(self.meeting.id), str(meeting2.id)]}
        response = self.client.delete(
            url, data, format="json", headers={"X-Api-Key": self.api_key_str}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("deleted successfully", response.data["message"])
        self.assertEqual(Meeting.objects.count(), 0)

    def test_bulk_delete_meetings_query_params(self):
        meeting2 = Meeting.objects.create(
            product=self.product,
            created_by_user=self.host_user,
            title="Second Voice Huddle",
            meeting_code="xyz-defg-hij",
            status="scheduled",
            timezone="Asia/Kolkata",
        )
        url = reverse("api_list_meetings") + f"?meeting_ids={self.meeting.id},{meeting2.id}"
        response = self.client.delete(url, headers={"X-Api-Key": self.api_key_str})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(Meeting.objects.count(), 0)


class ScheduleMeetingTests(APITestCase):

    def setUp(self):
        self.product = Product.objects.create(
            name="Test Product",
            slug="test-product",
            status="active",
        )
        self.api_key_str = "test-schedule-api-key-67890"
        self.api_key_obj = ProductApiKey.objects.create(
            product=self.product,
            key_prefix=self.api_key_str[:8],
            key_lookup_hash=ProductApiKey.compute_lookup_hash(self.api_key_str),
            api_key_hash=make_password(self.api_key_str),
            environment="development",
            is_active=True,
        )

    def test_schedule_meeting_with_explicit_api_key(self):
        url = reverse("api_schedule_meeting")
        data = {
            "email": "host@test.com",
            "name": "Host User",
            "title": "Discussion",
            "description": "Project sync",
            "datetime": "2026-06-25T17:00:00Z",
            "participant_emails": ["participant@test.com"],
        }
        response = self.client.post(
            url, data, format="json", headers={"X-Api-Key": self.api_key_str}
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("meeting_id", response.data)
        self.assertIn("meeting_code", response.data)

        meeting = Meeting.objects.get(id=response.data["meeting_id"])
        self.assertEqual(meeting.title, "Discussion")
        self.assertEqual(meeting.participants.count(), 1)

    def test_schedule_meeting_requires_api_key(self):
        url = reverse("api_schedule_meeting")
        data = {
            "email": "host@test.com",
            "name": "Host User",
            "title": "Discussion Missing Key",
            "datetime": "2026-06-25T17:00:00Z",
        }
        response = self.client.post(url, data, format="json")
        self.assertIn(response.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])

    def test_build_meeting_path_deterministic_and_secret_free(self):
        meeting = Meeting.objects.create(
            product=self.product,
            created_by_user=User.objects.create(
                product=self.product,
                external_user_id="host_det",
                email="host_det@test.com",
                name="Det Host",
                role="host",
            ),
            title="Det Huddle",
            meeting_code="det-hudd-lee",
            status="scheduled",
            timezone="Asia/Kolkata",
        )
        from apps.meetings.MeetingViews import build_meeting_path

        path1 = build_meeting_path(meeting, api_key=self.api_key_str)
        path2 = build_meeting_path(meeting, api_key=self.api_key_str)
        self.assertEqual(path1, path2)
        self.assertNotIn(self.api_key_str, path1)
        self.assertEqual(len(path1.strip("/").split("/")), 3)


class MicroserviceSecurityAndHealthTests(APITestCase):

    def test_health_endpoints_and_request_id(self):
        live = self.client.get("/health/live/", headers={"X-Request-ID": "req-test-123"})
        self.assertEqual(live.status_code, status.HTTP_200_OK)
        self.assertEqual(live["X-Request-ID"], "req-test-123")
        self.assertEqual(live.json()["status"], "ok")

        ready = self.client.get("/health/ready/")
        self.assertEqual(ready.status_code, status.HTTP_200_OK)
        self.assertEqual(ready.json()["status"], "ready")

    def test_legacy_api_key_backfill_and_inactive_product_block(self):
        product = Product.objects.create(name="Legacy", slug="legacy", status="active")
        raw_key = "legacy-raw-key-99999"
        key_obj = ProductApiKey.objects.create(
            product=product,
            api_key_hash=make_password(raw_key),
            environment="production",
            is_active=True,
        )
        self.client.force_authenticate(
            user=AuthenticatedJWTUser(email="legacy@test.com", username="legacy", user_id="1")
        )
        url = reverse("api_list_meetings")
        res = self.client.get(url, headers={"X-Api-Key": raw_key})
        self.assertEqual(res.status_code, status.HTTP_200_OK)

        key_obj.refresh_from_db()
        self.assertNotEqual(key_obj.key_lookup_hash, "")
        self.assertEqual(key_obj.key_prefix, raw_key[:8])

        product.status = "inactive"
        product.save()
        res_inactive = self.client.get(url, headers={"X-Api-Key": raw_key})
        self.assertIn(res_inactive.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])

    def test_rs256_jwt_authentication_stateless(self):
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

        token = jwt.encode(
            {"email": "jwtuser@test.com", "username": "jwtuser", "user_id": "42"},
            private_pem,
            algorithm="RS256",
        )

        class DummyRequest:
            headers = {"Authorization": f"Bearer {token}"}

        with override_settings(JWT_PUBLIC_KEY=public_pem):
            auth_result = MicroserviceJWTAuthentication().authenticate(DummyRequest())
            self.assertIsNotNone(auth_result)
            user, _ = auth_result
            self.assertTrue(user.is_authenticated)
            self.assertEqual(user.email, "jwtuser@test.com")
            self.assertEqual(user.id, "42")
