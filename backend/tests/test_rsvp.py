"""Tests for RSVP backend endpoints + admin guest list."""
import os
import uuid
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://captain-love-story.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"
PASSCODE = "jerizumil"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------------- POST /api/rsvp ----------------
class TestRsvpCreate:
    def test_create_rsvp_attending(self, session):
        name = f"TEST_Accept_{uuid.uuid4().hex[:6]}"
        r = session.post(f"{API}/rsvp", json={"name": name, "attending": True})
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == name
        assert data["attending"] is True
        assert isinstance(data["id"], str) and len(data["id"]) > 0
        assert "created_at" in data
        # Persistence check
        admin = session.get(f"{API}/rsvp/admin", params={"passcode": PASSCODE})
        assert admin.status_code == 200
        names = [g["name"] for g in admin.json()["guests"]]
        assert name in names

    def test_create_rsvp_declined(self, session):
        name = f"TEST_Decline_{uuid.uuid4().hex[:6]}"
        r = session.post(f"{API}/rsvp", json={"name": name, "attending": False})
        assert r.status_code == 200
        data = r.json()
        assert data["attending"] is False
        assert data["name"] == name

    def test_create_rsvp_blank_name(self, session):
        r = session.post(f"{API}/rsvp", json={"name": "   ", "attending": True})
        assert r.status_code == 400, r.text

    def test_create_rsvp_empty_name(self, session):
        r = session.post(f"{API}/rsvp", json={"name": "", "attending": True})
        assert r.status_code == 400


# ---------------- GET /api/rsvp/admin ----------------
class TestRsvpAdmin:
    def test_admin_wrong_passcode(self, session):
        r = session.get(f"{API}/rsvp/admin", params={"passcode": "wrong"})
        assert r.status_code == 401

    def test_admin_missing_passcode(self, session):
        r = session.get(f"{API}/rsvp/admin")
        assert r.status_code in (401, 422)

    def test_admin_correct_passcode(self, session):
        # seed one
        seed = f"TEST_Admin_{uuid.uuid4().hex[:6]}"
        session.post(f"{API}/rsvp", json={"name": seed, "attending": True})

        r = session.get(f"{API}/rsvp/admin", params={"passcode": PASSCODE})
        assert r.status_code == 200
        data = r.json()
        assert "total" in data and "attending" in data and "not_attending" in data
        assert "guests" in data and isinstance(data["guests"], list)
        assert data["total"] == data["attending"] + data["not_attending"]
        names = [g["name"] for g in data["guests"]]
        assert seed in names
        # ensure _id is not exposed
        for g in data["guests"]:
            assert "_id" not in g
            assert "id" in g and "name" in g and "attending" in g and "created_at" in g
