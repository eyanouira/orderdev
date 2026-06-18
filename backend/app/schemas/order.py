from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class OrderItemBase(BaseModel):
    product_id: int
    product_name: Optional[str] = None
    quantity: int = Field(..., gt=0)
    unit_price: float = Field(..., gt=0)
    subtotal: float


class OrderItemCreate(OrderItemBase):
    pass


class OrderItemOut(OrderItemBase):
    id: int
    order_id: int

    class Config:
        from_attributes = True


class OrderBase(BaseModel):
    customer_id: int
    customer_name: Optional[str] = None
    status: str = "pending"
    total_amount: float = 0.0
    currency: str = "MAD"
    notes: Optional[str] = None
    shipping_address: Optional[str] = None


class OrderCreate(OrderBase):
    items: List[OrderItemCreate] = []


class OrderUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None
    shipping_address: Optional[str] = None
    total_amount: Optional[float] = None


class OrderOut(OrderBase):
    id: int
    reference: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class OrderListResponse(BaseModel):
    items: List[OrderOut]
    total: int
    page: int
    per_page: int
    pages: int
