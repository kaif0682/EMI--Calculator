from fastapi import APIRouter, HTTPException
from typing import Annotated

from pydantic import BaseModel, Field
from services.emi_calculator import calculate_emi


class EmiRequest(BaseModel):
    loan_amount: Annotated[float, Field(
        gt=0, allow_inf_nan=False, examples=[500000])]
    annual_interest_rate: Annotated[float, Field(
        ge=0, le=50, allow_inf_nan=False, examples=[8.5])]
    tenure_months: Annotated[int, Field(
        gt=0, le=600, strict=True, examples=[60])]


class EmiResponse(BaseModel):
    monthly_emi: float
    principal_amount: float
    total_interest: float
    total_payment: float


router = APIRouter()


@router.post("/calculate-emi", response_model=EmiResponse)
def calculate_emi_route(req: EmiRequest):
    try:
        result = calculate_emi(
            req.loan_amount, req.annual_interest_rate, req.tenure_months)
        return EmiResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
