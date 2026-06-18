from fastapi import APIRouter, Depends
from app.services.currency_service import get_exchange_rates
from app.core.security import get_current_user

router = APIRouter()


@router.get("/rates")
async def fetch_rates(_=Depends(get_current_user)):
    """
    Get current exchange rates (cached via Redis).
    """
    return await get_exchange_rates()
