from pydantic import BaseModel
from typing import Optional

class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = ""
    priority: str = "medium"

class Task(BaseModel):
    id: str
    title: str
    description: str
    priority: str
    status: str = "pending"