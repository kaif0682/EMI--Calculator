import math


def calculate_emi(loan_amount: float, annual_interest_rate: float, tenure_months: int) -> dict:
    if not math.isfinite(loan_amount) or loan_amount <= 0:
        raise ValueError("Loan amount must be greater than zero.")
    if not math.isfinite(annual_interest_rate) or not (0 <= annual_interest_rate <= 50):
        raise ValueError("Interest rate must be between 0 and 50%.")
    if isinstance(tenure_months, bool) or not isinstance(tenure_months, int) or tenure_months < 1:
        raise ValueError("Tenure must be a positive whole number of months.")

    monthly_rate = annual_interest_rate / 12 / 100

    if monthly_rate == 0:
        emi = loan_amount / tenure_months
        total_interest = 0.0
    else:
        exponent = tenure_months * math.log1p(monthly_rate)
        emi = loan_amount * monthly_rate / -math.expm1(-exponent)
        total_interest = emi * tenure_months - loan_amount

    principal_amount = round(loan_amount, 2)
    total_interest = round(total_interest, 2)
    total_payment = round(principal_amount + total_interest, 2)
    return {
        "monthly_emi": round(emi, 2),
        "principal_amount": principal_amount,
        "total_interest": total_interest,
        "total_payment": total_payment,
    }
