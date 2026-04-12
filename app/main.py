from fastapi import FastAPI
from app.routes.todo import router as todo_router

app = FastAPI(title="Todo API", version="1.0.0")

app.include_router(todo_router, prefix="/api/v1")

@app.get("/health")
async def health():
    return {"status": "ok"}
