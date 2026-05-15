import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import auth, destinations, journals, stats

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Wandr API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)
app.include_router(destinations.router)
app.include_router(journals.router)
app.include_router(stats.router)


@app.get("/")
def root():
    return {"status": "ok", "app": "Wandr API"}


@app.get("/health")
def health():
    return {"status": "healthy"}