from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from .jwks import get_jwks_payload


class JWKSView(APIView):
    authentication_classes = []
    permission_classes = (AllowAny,)

    def get(self, request):
        return Response(get_jwks_payload())
