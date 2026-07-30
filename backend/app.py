from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.prediction import router as prediction_router
from routes.dashboard import router as dashboard_router


app = FastAPI(
    title="SERASI API",
    description="Sistem Rekomendasi Penempatan Unit Kerja Perawat Berbasis Random Forest",
    version="1.0.0"
)

# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://serasi-frontend.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================================
# ROUTES
# =====================================================

app.include_router(prediction_router)

app.include_router(dashboard_router)


# =====================================================
# ROOT
# =====================================================

@app.get("/")
def root():

    return {

        "status": "success",

        "message": "SERASI Backend Running"

    }