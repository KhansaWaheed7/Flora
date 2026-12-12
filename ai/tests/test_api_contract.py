import sys
import unittest
from pathlib import Path

AI_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(AI_DIR))

from fastapi.testclient import TestClient
from app import app


class APIContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)
        cls.valid_payload = {
            "age": 28, "bmi": 23.5, "cycleLength": 28,
            "irregularPeriods": True, "weightGain": True, "acne": True,
            "hairLoss": False, "excessiveHairGrowth": True,
            "darkSkinPatches": False, "exercise": False, "fastFood": True,
        }

    def test_health_endpoint(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "experimental_screening_only")

    def test_valid_prediction_preserves_legacy_keys_and_disclaimers(self):
        response = self.client.post("/predict", json=self.valid_payload)
        self.assertEqual(response.status_code, 200)
        body = response.json()
        for key in ("prediction", "probability", "confidence", "risk", "threshold", "topFactors", "dataWarnings", "disclaimer"):
            self.assertIn(key, body)
        self.assertIn(body["screeningResult"], ("screen_positive", "screen_negative"))
        self.assertTrue(any("Cycle length was not used" in warning for warning in body["dataWarnings"]))
        self.assertIn("not diagnostic", body["confidenceNote"])

    def test_invalid_cycle_length_is_rejected(self):
        for value in (14, 61):
            payload = {**self.valid_payload, "cycleLength": value}
            self.assertEqual(self.client.post("/predict", json=payload).status_code, 422)

    def test_extra_unexpected_fields_are_rejected(self):
        payload = {**self.valid_payload, "unknownField": 1}
        self.assertEqual(self.client.post("/predict", json=payload).status_code, 422)


if __name__ == "__main__":
    unittest.main()
