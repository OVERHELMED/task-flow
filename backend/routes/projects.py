from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from services.firestore_service import firestore_service
from utils.auth import verify_token

router = APIRouter(prefix="/projects", tags=["projects"])

class ProjectBase(BaseModel):
    name: str
    description: str
    deadline: Optional[str] = None
    status: str = "active"
    members: Optional[List[str]] = None # Optional for creation, defaults to creator if empty

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: str
    creatorEmail: str
    createdAt: str

@router.post("/", response_model=Project)
async def create_project(project: ProjectCreate, user=Depends(verify_token)):
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create projects")
    try:
        project_data = project.dict()
        project_data["createdAt"] = datetime.now().isoformat()
        
        # Admin can select members, otherwise default to creator
        if not project_data.get("members"):
            project_data["members"] = [user["uid"]]
        elif user["uid"] not in project_data["members"]:
            project_data["members"].append(user["uid"])
            
        project_data["creatorEmail"] = user["email"]
        
        doc_id = firestore_service.create_document("projects", project_data)
        
        return {**project_data, "id": doc_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/", response_model=List[Project])
async def get_projects(user=Depends(verify_token)):
    try:
        if user.get("role") == "admin":
            projects = firestore_service.get_all_projects()
        else:
            projects = firestore_service.get_user_projects(user["uid"])
        return projects
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{project_id}")
async def delete_project(project_id: str, user=Depends(verify_token)):
    try:
        doc = firestore_service.get_document("projects", project_id)
        
        if not doc:
            raise HTTPException(status_code=404, detail="Project not found")
        
        # Only admin or project creator can delete
        if user.get("role") != "admin" and user.get("email") != doc.get("creatorEmail"):
            raise HTTPException(status_code=403, detail="Only Admins or the Project Creator can delete this project")
            
        # Clean up tasks first
        firestore_service.delete_project_tasks(project_id)
        
        firestore_service.delete_document("projects", project_id)
        return {"message": "Project and associated tasks deleted successfully"}
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{project_id}/members")
async def get_project_members(project_id: str, user=Depends(verify_token)):
    try:
        # Verify user has access to the project
        project = firestore_service.get_document("projects", project_id)
        if not project or user["uid"] not in project.get("members", []):
            raise HTTPException(status_code=403, detail="Not authorized to view members of this project")
            
        members = firestore_service.get_project_members(project_id)
        return members
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{project_id}/members/{member_uid}")
async def add_project_member(project_id: str, member_uid: str, user=Depends(verify_token)):
    try:
        # Verify user is authorized (Admin or Project Creator)
        project = firestore_service.get_document("projects", project_id)
        if not project or user["uid"] not in project.get("members", []):
             raise HTTPException(status_code=403, detail="Not authorized to manage members of this project")
             
        success = firestore_service.add_project_member(project_id, member_uid)
        if not success:
            raise HTTPException(status_code=404, detail="Project not found")
            
        return {"message": "Member added successfully"}
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
