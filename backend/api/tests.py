import secrets
import json
import os
from unittest.mock import patch
from rest_framework.test import APITestCase
from .models import UserProfile


class CareerTests(APITestCase):
    profile = dict(study="Computing", hobby="Painting", skill="Python", job="Engineer")

    def test_save(self):
        response = self.client.post("/api/user-profile/", self.profile, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(UserProfile.objects.count(), 1)

    def test_required_fields(self):
        self.assertEqual(self.client.post("/api/insights/", {}).status_code, 400)

    @patch.dict(os.environ, GEMINI_API_KEY="", GEMINI_MODEL="")
    def test_unconfigured(self):
        self.assertEqual(self.client.post("/api/insights/", self.profile).status_code, 503)

    @patch.dict(os.environ, GEMINI_API_KEY=secrets.token_urlsafe(24), GEMINI_MODEL="mock")
    @patch("api.views.requests.post")
    def test_catalogue_filter(self, post):
        result = {"job_titles": ["Developer"], "recommended_enterprises": ["Deloitte", "Unknown"]}
        post.return_value.json.return_value = {
            "candidates": [{"content": {"parts": [{"text": json.dumps(result)}]}}]
        }
        response = self.client.post("/api/insights/", self.profile, format="json")
        self.assertEqual(response.json()["recommended_enterprises"], ["Deloitte"])
