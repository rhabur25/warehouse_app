from fastapi.staticfiles import StaticFiles
from fastapi import FastAPI
from sqlmodel import Session, select
from models import engine, Product

app = FastAPI()

@app.get("/inventory")
def get_inventory():
    with Session(engine) as session:
        return session.exec(select(Product)).all()

@app.delete("/inventory/{product_id}")
def delete_inventory(product_id: int):
    with Session(engine) as session:
        product = session.get(Product, product_id)
        if product:
            session.delete(product)
            session.commit()
            return {"message": "Product deleted successfully"}
        return {"message": "Product not found"}

@app.post("/inventory")
def add_inventory(product: Product):
    with Session(engine) as session:
        session.add(product)
        session.commit()
        session.refresh(product)
        return product

@app.put("/inventory/{product_id}")
def update_inventory(product_id: int, updated_product: Product):
    with Session(engine) as session:
        product = session.get(Product, product_id)
        if product:
            product.name = updated_product.name
            product.category = updated_product.category
            product.sku = updated_product.sku
            product.price = updated_product.price
            product.quantity = updated_product.quantity
            product.reorder_lvl = updated_product.reorder_lvl
            session.commit()
            session.refresh(product)
            return product
        return {"message": "Product not found"}

        
app.mount("/", StaticFiles(directory="static", html=True), name="static")