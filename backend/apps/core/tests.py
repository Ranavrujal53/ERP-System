"""Tests for Phase 1 core foundation endpoints and configuration."""
from django.test import TestCase
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient


class HealthCheckTests(TestCase):
    """Verify the core health check and OpenAPI schema endpoints."""

    def setUp(self):
        self.client = APIClient()

    def test_health_check_returns_ok(self):
        """GET /api/health/ confirms service and SQLite database connectivity."""
        url = reverse("core:health-check")
        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            response.json(),
            {
                "status": "ok",
                "service": "rana-erp-api",
                "database": "connected",
            },
        )

    def test_openapi_schema_endpoint_is_accessible(self):
        """GET /api/schema/ returns valid OpenAPI schema."""
        url = reverse("schema")
        response = self.client.get(url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("Rana ERP API", response.content.decode("utf-8"))
