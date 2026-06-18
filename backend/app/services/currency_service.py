import httpx
import json
import redis
from fastapi import HTTPException
import logging

from app.core.config import settings

logger = logging.getLogger(__name__)

# Redis client configuration
try:
    redis_client = redis.from_url(settings.REDIS_URL, decode_responses=True)
except Exception as e:
    logger.error(f"Failed to connect to Redis: {e}")
    redis_client = None

CACHE_KEY = "exchange_rates"


async def get_exchange_rates():
    """
    Fetch exchange rates from Open Exchange Rates API.
    Uses Redis caching to avoid exceeding API rate limits.
    """
    # 1. Try to get from cache
    if redis_client:
        try:
            cached_data = redis_client.get(CACHE_KEY)
            if cached_data:
                return json.loads(cached_data)
        except Exception as e:
            logger.warning(f"Redis cache read error: {e}")

    # 2. If not in cache, fetch from API
    url = f"{settings.EXCHANGE_API_URL}?app_id={settings.EXCHANGE_API_KEY}" if settings.EXCHANGE_API_KEY else settings.EXCHANGE_API_URL
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=10.0)
            response.raise_for_status()
            data = response.json()
            
            # Extract only the currencies we need for the project
            # Base is usually USD for free tier of Open Exchange Rates
            rates = data.get("rates", {})
            relevant_rates = {
                "USD": rates.get("USD", 1.0),
                "EUR": rates.get("EUR", 0.92),
                "MAD": rates.get("MAD", 10.05),
                "GBP": rates.get("GBP", 0.79)
            }
            
            result = {
                "base": data.get("base", "USD"),
                "rates": relevant_rates,
                "timestamp": data.get("timestamp")
            }

            # 3. Save to cache
            if redis_client:
                try:
                    redis_client.setex(
                        CACHE_KEY,
                        settings.EXCHANGE_CACHE_TTL,
                        json.dumps(result)
                    )
                except Exception as e:
                    logger.warning(f"Redis cache write error: {e}")
                    
            return result
            
    except httpx.RequestError as e:
        logger.error(f"Error fetching exchange rates: {e}")
        # Fallback rates if API fails and cache is empty
        return {
            "base": "USD",
            "rates": {"USD": 1.0, "EUR": 0.92, "MAD": 10.05, "GBP": 0.79},
            "timestamp": None,
            "error": "Using fallback rates due to API error"
        }
