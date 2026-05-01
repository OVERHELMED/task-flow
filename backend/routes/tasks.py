from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from services.firestore_service import firestore_service
from utils.auth import verify_token

router = APIRouter(prefix="/tasks", tags=["tasks"])

class TaskBase(BaseModel):
    projectId: str
    projectTitle: Optional[str] = None
    title: str
    description: Optional[str] = None
    status: str = "todo"
    priority: str = "medium"
    assigneeIds: List[str] = []
    assigneeEmails: List[str] = []
    assignedBy: Optional[str] = None
    dueDate: Optional[str] = None

class TaskCreate(TaskBase):
    pass

class Task(TaskBase):
    id: str

@router.post("/", response_model=Task)
async def create_task(task: TaskCreate, user=Depends(verify_token)):
    try:
        # Verify user has access to the project
        project = firestore_service.get_document("projects", task.projectId)
        if not project or user["uid"] not in project.get("members", []):
            raise HTTPException(status_code=403, detail="Not authorized to add tasks to this project")
        
        task_data = task.dict()
        task_data["assignedBy"] = user["email"] # Record who assigned the task
        task_data["projectTitle"] = project.get("name", "Unknown Project") # Denormalization
        
        doc_id = firestore_service.create_document("tasks", task_data)
        
        return {**task_data, "id": doc_id}
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/me", response_model=List[Task])
async def get_my_tasks(user=Depends(verify_token)):
    try:
        tasks = firestore_service.get_user_tasks(user["uid"])
        return tasks
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/project/{project_id}", response_model=List[Task])
async def get_project_tasks(project_id: str, user=Depends(verify_token)):
    try:
        # Verify user has access to the project
        project = firestore_service.get_document("projects", project_id)
        if not project or user["uid"] not in project.get("members", []):
            raise HTTPException(status_code=403, detail="Not authorized to view tasks for this project")
            
        tasks = firestore_service.get_project_tasks(project_id)
        return tasks
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.patch("/{task_id}", response_model=Task)
async def update_task(task_id: str, updates: dict, user=Depends(verify_token)):
    try:
        task = firestore_service.get_document("tasks", task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
            
        # Verify access to project
        project = firestore_service.get_document("projects", task["projectId"])
        if not project or user["uid"] not in project.get("members", []):
            raise HTTPException(status_code=403, detail="Not authorized to update this task")
            
        firestore_service.update_document("tasks", task_id, updates)
        updated_task = firestore_service.get_document("tasks", task_id)
        return updated_task
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{task_id}")
async def delete_task(task_id: str, user=Depends(verify_token)):
    try:
        task = firestore_service.get_document("tasks", task_id)
        if not task:
            raise HTTPException(status_code=404, detail="Task not found")
            
        # Verify access to project
        project = firestore_service.get_document("projects", task["projectId"])
        if not project or user["uid"] not in project.get("members", []):
            raise HTTPException(status_code=403, detail="Not authorized to delete this task")
            
        firestore_service.delete_document("tasks", task_id)
        return {"message": "Task deleted successfully"}
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
