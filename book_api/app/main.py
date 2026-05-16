# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from .routers import books

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Books API",
    description="A simple CRUD API for Books using FastAPI. Demonstrates JSON, validation, and REST patterns.",
    version="1.0.0",
)

# Enable CORS for React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(books.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "Welcome to the Books API"}


