from fastapi import APIRouter
from app.core.models import TaskCreate
from app.services import task_service

router = APIRouter()

@router.post("/tasks")
def create_task(payload: TaskCreate):
    return task_service.create_task(payload)

@router.get("/tasks")
def get_tasks():
    return task_service.get_all_tasks()

@router.put("/tasks/{task_id}/{status}")
def update_task(task_id: str, status: str):
    return task_service.update_status(task_id, status)