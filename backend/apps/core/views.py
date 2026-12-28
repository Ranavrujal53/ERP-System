"""Core API views."""
from django.db import connection
from django.db.utils import DatabaseError
from drf_spectacular.utils import OpenApiResponse, extend_schema, inline_serializer
from rest_framework import serializers, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView


class HealthCheckView(APIView):
    """Verify API service and database connectivity."""

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Health check",
        description="Checks API availability and database connectivity.",
        responses={
            200: OpenApiResponse(
                response=inline_serializer(
                    name="HealthCheckResponse",
                    fields={
                        "status": serializers.CharField(),
                        "service": serializers.CharField(),
                        "database": serializers.CharField(),
                    },
                ),
                description="Service and database are healthy.",
            ),
            503: OpenApiResponse(description="Database connection failed."),
        },
        tags=["System"],
    )
    def get(self, request):
        """Return service and database health status."""
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()
            db_status = "connected"
            http_status = status.HTTP_200_OK
            overall = "ok"
        except DatabaseError:
            db_status = "error"
            http_status = status.HTTP_503_SERVICE_UNAVAILABLE
            overall = "degraded"

        return Response(
            {
                "status": overall,
                "service": "rana-erp-api",
                "database": db_status,
            },
            status=http_status,
        )
