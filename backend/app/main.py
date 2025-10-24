from fastapi import FastAPI
from app.routes.ev_routes import router as ev_router

app = FastAPI()
app.include_router(ev_router)
