from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.database import create_tables
from app.core.config import settings
from app.routers import auth, orders, products, customers, dashboard, currency


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup / shutdown lifecycle."""
    create_tables()
    yield


app = FastAPI(
    title="OrderDevOps API",
    description="Système de Gestion des Commandes — Projet DevNet",
    version="1.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    lifespan=lifespan,
)

# ─── CORS ────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Routers ─────────────────────────────────────────────────────────────────
app.include_router(auth.router,      prefix="/api/v1/auth",      tags=["Auth"])
app.include_router(orders.router,    prefix="/api/v1/orders",    tags=["Orders"])
app.include_router(products.router,  prefix="/api/v1/products",  tags=["Products"])
app.include_router(customers.router, prefix="/api/v1/customers", tags=["Customers"])
app.include_router(dashboard.router, prefix="/api/v1/dashboard", tags=["Dashboard"])
app.include_router(currency.router,  prefix="/api/v1/currency",  tags=["Currency"])


@app.get("/api/v1/health", tags=["Health"])
def health_check():
    return {"status": "ok", "service": "OrderDevOps API", "version": "1.0.0"}
