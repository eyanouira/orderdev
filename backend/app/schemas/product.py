from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class ProductBase(BaseModel):
    name: str
    sku: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: float = Field(..., gt=0)
    stock: int = Field(0, ge=0)
    min_stock: int = Field(5, ge=0)
    unit: str = "unité"


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[float] = None
    stock: Optional[int] = None
    min_stock: Optional[int] = None
    unit: Optional[str] = None
    is_active: Optional[int] = None


class ProductOut(ProductBase):
    id: int
    is_active: int
    created_at: datetime

    class Config:
        from_attributes = True
