import uuid
from app.core.storage import tasks
from app.core.models import Task

def create_task(data):
    task_id = str(uuid.uuid4())

    task = Task(
        id=task_id,
        title=data.title,
        description=data.description,
        priority=data.priority
    )

    tasks[task_id] = task
    return task

def get_all_tasks():
    return list(tasks.values())

def update_status(task_id: str, status: str):
    task = tasks.get(task_id)
    if not task:
        return None
    task.status = status
    return task
