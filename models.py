from typing import Optional
from sqlmodel import Field, SQLModel, create_engine

DATABASE_URL = "sqlite:///warehouse.db"

engine = create_engine(DATABASE_URL, echo=False)


class Product(SQLModel, table=True):
    id:          Optional[int] = Field(default=None, primary_key=True)
    name:        str           = Field(nullable=False)
    category:    str           = Field(nullable=False)
    sku:         str           = Field(nullable=False, unique=True)
    price:       float         = Field(nullable=False)
    quantity:    int           = Field(default=0)
    reorder_lvl: int           = Field(default=10)


def create_db_and_tables():
    SQLModel.metadata.create_all(engine)
