from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # Application
    APP_NAME: str = "OrderDevOps"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    # Database
    DATABASE_URL: str = "postgresql://orderuser:orderpass@postgres:5432/orderdevops"

    # Redis
    REDIS_URL: str = "redis://redis:6379/0"

    # JWT Security
    SECRET_KEY: str = "change-me-in-production-super-secret-key-32chars"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5173", "http://frontend:80"]

    # External API — Open Exchange Rates
    EXCHANGE_API_URL: str = "https://open.er-api.com/v6/latest"
    EXCHANGE_API_KEY: str = ""  # Optional, free tier available
    EXCHANGE_CACHE_TTL: int = 3600  # 1 hour
    
    # Default Currency
    DEFAULT_CURRENCY: str = "TND"

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
