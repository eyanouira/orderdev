from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from datetime import datetime, timezone

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.order import Order
from app.models.product import Product
from app.models.customer import Customer

router = APIRouter()


@router.get("/stats")
def get_stats(db: Session = Depends(get_db), _=Depends(get_current_user)):
    now = datetime.now(timezone.utc)

    # Totals
    total_orders = db.query(func.count(Order.id)).scalar()
    total_customers = db.query(func.count(Customer.id)).scalar()
    total_products = db.query(func.count(Product.id)).filter(Product.is_active == 1).scalar()
    total_revenue = db.query(func.coalesce(func.sum(Order.total_amount), 0)).scalar()

    # Today
    today_orders = db.query(func.count(Order.id)).filter(
        func.date(Order.created_at) == now.date()
    ).scalar()
    today_revenue = db.query(func.coalesce(func.sum(Order.total_amount), 0)).filter(
        func.date(Order.created_at) == now.date()
    ).scalar()

    # Status breakdown
    status_breakdown = db.query(
        Order.status, func.count(Order.id)
    ).group_by(Order.status).all()

    # Low stock
    low_stock_count = db.query(func.count(Product.id)).filter(
        Product.is_active == 1,
        Product.stock <= Product.min_stock,
    ).scalar()

    # Monthly revenue (last 6 months)
    monthly = db.query(
        extract("month", Order.created_at).label("month"),
        extract("year", Order.created_at).label("year"),
        func.sum(Order.total_amount).label("revenue"),
        func.count(Order.id).label("orders"),
    ).group_by("year", "month").order_by("year", "month").limit(6).all()

    return {
        "total_orders": total_orders,
        "total_customers": total_customers,
        "total_products": total_products,
        "total_revenue": round(float(total_revenue), 2),
        "today_orders": today_orders,
        "today_revenue": round(float(today_revenue), 2),
        "low_stock_count": low_stock_count,
        "status_breakdown": {s: c for s, c in status_breakdown},
        "monthly_stats": [
            {"month": int(r.month), "year": int(r.year),
             "revenue": round(float(r.revenue), 2), "orders": r.orders}
            for r in monthly
        ],
    }
