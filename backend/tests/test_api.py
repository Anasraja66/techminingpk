from fastapi.testclient import TestClient

from app.main import app


def test_health_and_anomalies():
    with TestClient(app) as client:
        health = client.get("/health")
        assert health.status_code == 200
        assert health.json()["status"] == "ok"

        res = client.get("/v1/anomalies?aoi=chagai")
        assert res.status_code == 200
        data = res.json()
        assert data["type"] == "FeatureCollection"
        assert len(data["features"]) >= 1
        assert data["features"][0]["properties"]["target_id"] == "CHG-04"


def test_screen_endpoint():
    with TestClient(app) as client:
        res = client.post(
            "/v1/screen",
            json={
                "min_lon": 64.0,
                "min_lat": 28.8,
                "max_lon": 64.6,
                "max_lat": 29.2,
                "mineral": "Copper / Gold",
                "grid_size": 2,
            },
        )
        assert res.status_code == 200
        body = res.json()
        assert body["type"] == "FeatureCollection"
        assert len(body["features"]) == 4
        assert 0.0 <= body["features"][0]["properties"]["prospectivity_rf"] <= 1.0


def test_advisor_fallback_and_leads():
    with TestClient(app) as client:
        adv = client.post(
            "/v1/advisor",
            json={
                "mineral": "Copper",
                "location": "Chagai, Balochistan",
                "stage": "Exploration",
                "challenges": ["Drill targeting"],
                "description": "We have a 120 sq km porphyry copper concession and need reviewed drill targets.",
                "goals": "Rank top zones before drilling",
            },
        )
        assert adv.status_code == 200
        body = adv.json()
        assert body["ok"] is True
        assert body["advice"]["recommendations"][0]["serviceId"] == "exploration"

        audit = client.post(
            "/v1/audit-requests",
            json={
                "name": "Anas",
                "country": "Pakistan",
                "concession": "Chagai Block-4",
                "mineral": "Copper / Gold",
                "contact": "anas@techminingglobal.com",
                "notes": "Pilot screening request",
            },
        )
        assert audit.status_code == 201
        assert audit.json()["ok"] is True


def test_chagai_demo_deliverables():
    with TestClient(app) as client:
        pdf_res = client.get("/v1/demo/chagai-audit.pdf")
        assert pdf_res.status_code == 200
        assert pdf_res.headers["content-type"] == "application/pdf"
        assert pdf_res.content[:4] == b"%PDF"

        kml_res = client.get("/v1/demo/chagai-audit.kml")
        assert kml_res.status_code == 200
        assert "<kml" in kml_res.text

        geo_res = client.get("/v1/demo/chagai-audit.geojson")
        assert geo_res.status_code == 200
        assert geo_res.json()["type"] == "FeatureCollection"


def test_geosuite_discovery_and_equipment():
    with TestClient(app) as client:
        dh = client.get("/v1/geosuite/drill-holes")
        assert dh.status_code == 200
        assert dh.json()["count"] >= 3
        assert dh.json()["items"][0]["hole_id"] == "DH-CHG-01"

        eq = client.get("/v1/geosuite/equipment")
        assert eq.status_code == 200
        assert eq.json()["count"] >= 4
        assert eq.json()["items"][0]["asset_code"] == "CR-001"
