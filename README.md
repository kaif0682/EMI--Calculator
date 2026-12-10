# EMI Calculator

A responsive loan EMI calculator built with React, Vite, and FastAPI. It calculates results through the backend API and does not store or transmit loan data to a database.

## Screenshot

![EMI Calculator showing loan inputs, calculated results, payment breakdown, and About section](frontend/emi-calculator.png)

## Features

- Calculates monthly EMI, principal, total interest, and total payment.
- Supports tenure in months or years and zero-interest loans.
- Validates amounts, interest rates, and whole-month tenure in the browser and API.
- Formats results using Indian Rupees and visualizes principal versus interest.
- Provides a JSON API at `POST /api/calculate-emi`.
- Offers loading feedback, reset controls, and field-level validation messages.

## Technology

- Frontend: React 18, Vite, Tailwind CSS
- Backend: Python, FastAPI, Pydantic
- Tests: Python `unittest` and FastAPI `TestClient`

## Project Structure

```text
emi-calculator/
├── backend/
│   ├── main.py
│   ├── routes/emi.py
│   ├── services/emi_calculator.py
│   └── tests/test_emi.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## Calculation

The monthly payment uses the standard EMI formula:

```text
EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
```

`P` is the principal, `R` is the monthly interest rate (`annual rate / 12 / 100`), and `N` is the number of monthly instalments. At a 0% interest rate, the calculator uses `EMI = P / N`.

## Requirements

- Python 3.10 or later

## Run Locally

Requirements: Python 3.10 or later, Node.js 18 or later, and npm.

In PowerShell, create the backend environment, install dependencies, and start FastAPI:

```powershell
cd .\backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

In a second terminal, install frontend dependencies and start Vite:

```powershell
cd .\frontend
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173`). The development server proxies `/api` requests to FastAPI on port `8000`. Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

On macOS or Linux, activate the virtual environment with `source .venv/bin/activate` instead of the PowerShell activation command.

## Test and Build

Run backend calculation and API tests from `backend/`:

```powershell
python -m unittest discover -s tests -v
```

Create a production frontend build from `frontend/`:

```powershell
npm run build
```

Check frontend lint from `frontend/`:

```powershell
npm run lint
```

## API

Request body:

```json
{
  "loan_amount": 500000,
  "annual_interest_rate": 8.5,
  "tenure_months": 60
}
```

Successful responses contain `monthly_emi`, `principal_amount`, `total_interest`, and `total_payment`. Invalid request values return FastAPI validation errors with HTTP `422`.

Example response for the request above:

```json
{
  "monthly_emi": 10258.27,
  "principal_amount": 500000,
  "total_interest": 115495.94,
  "total_payment": 615495.94
}
```

The values are calculated from the formula; they are not hardcoded into the endpoint. Loan amounts must be positive, the annual rate must be between 0 and 50%, and tenure must be a positive whole number of months (up to 600).
