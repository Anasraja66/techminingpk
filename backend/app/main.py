from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import advisor, anomalies, geosuite, leads
from app.api.v1.geosuite import seed_geosuite_demo_data
from app.core.config import settings
from app.db.session import Base, SessionLocal, engine
from app.services.spectral import seed_default_anomalies


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Initialize database schema and seed benchmark anomaly targets on startup."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_default_anomalies(db)
        seed_geosuite_demo_data(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["Health"])
def health_check():
    """Service health probe for Docker and Nginx."""
    return {"status": "ok", "service": settings.app_name, "version": settings.app_version}


# Expose both /v1/* (matching public API docs) and /api/v1/* (for reverse-proxy routing)
for prefix in ("/v1", "/api/v1"):
    app.include_router(anomalies.router, prefix=prefix)
    app.include_router(leads.router, prefix=prefix)
    app.include_router(advisor.router, prefix=prefix)
    app.include_router(geosuite.router, prefix=prefix)
