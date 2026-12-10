from services.emi_calculator import calculate_emi
from main import app
from fastapi.testclient import TestClient
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))


class EmiCalculationTests(unittest.TestCase):
    def test_standard_calculation(self):
        result = calculate_emi(500000, 8.5, 60)

        self.assertEqual(result["monthly_emi"], 10258.27)
        self.assertEqual(result["principal_amount"], 500000)
        self.assertEqual(result["total_interest"], 115495.94)
        self.assertEqual(result["total_payment"], 615495.94)

    def test_zero_interest_calculation(self):
        result = calculate_emi(120000, 0, 12)

        self.assertEqual(result["monthly_emi"], 10000)
        self.assertEqual(result["total_interest"], 0)
        self.assertEqual(result["total_payment"], 120000)

    def test_different_tenure_calculation(self):
        result = calculate_emi(300000, 10, 36)

        self.assertEqual(result["monthly_emi"], 9680.16)
        self.assertEqual(result["total_interest"], 48485.62)
        self.assertEqual(result["total_payment"], 348485.62)

    def test_service_rejects_invalid_values(self):
        invalid_inputs = [
            (0, 8.5, 60),
            (500000, -5, 60),
            (500000, 50.1, 60),
            (500000, 8.5, 0),
            (500000, 8.5, 1.5),
        ]

        for values in invalid_inputs:
            with self.subTest(values=values), self.assertRaises(ValueError):
                calculate_emi(*values)


class EmiApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_calculate_emi_endpoint(self):
        response = self.client.post(
            "/api/calculate-emi",
            json={
                "loan_amount": 500000,
                "annual_interest_rate": 8.5,
                "tenure_months": 60,
            },
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            {
                "monthly_emi": 10258.27,
                "principal_amount": 500000,
                "total_interest": 115495.94,
                "total_payment": 615495.94,
            },
        )

    def test_api_handles_zero_interest(self):
        response = self.client.post(
            "/api/calculate-emi",
            json={
                "loan_amount": 120000,
                "annual_interest_rate": 0,
                "tenure_months": 12,
            },
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["monthly_emi"], 10000)

    def test_api_rejects_invalid_and_missing_values(self):
        invalid_requests = [
            {"loan_amount": 0, "annual_interest_rate": 8.5, "tenure_months": 60},
            {"loan_amount": 500000, "annual_interest_rate": -5, "tenure_months": 60},
            {"loan_amount": 500000, "annual_interest_rate": 8.5, "tenure_months": 1.5},
            {"loan_amount": 500000, "annual_interest_rate": 8.5},
        ]

        for payload in invalid_requests:
            with self.subTest(payload=payload):
                response = self.client.post("/api/calculate-emi", json=payload)
                self.assertEqual(response.status_code, 422)


if __name__ == "__main__":
    unittest.main()
