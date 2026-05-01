from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from services.firestore_service import firestore_service
from utils.auth import verify_token

router = APIRouter(prefix="/teams", tags=["teams"])

class TeamBase(BaseModel):
    name: str
    leaderId: str
    members: List[str]
    projectId: Optional[str] = None
    isActive: bool = True

class TeamCreate(TeamBase):
    pass

class Team(TeamBase):
    id: str

@router.post("/", response_model=Team)
async def create_team(team: TeamCreate, user=Depends(verify_token)):
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Only admins can create teams")
    try:
        # Only admins should create teams (logic to be refined with role check)
        team_data = team.dict()
        doc_id = firestore_service.create_team(team_data)
        return {**team_data, "id": doc_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/me", response_model=List[Team])
async def get_my_teams(user=Depends(verify_token)):
    try:
        teams = firestore_service.get_user_teams(user["uid"])
        return teams
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/", response_model=List[Team])
async def get_all_teams(user=Depends(verify_token)):
    try:
        # In a real app, only admins would call this
        teams = firestore_service.get_all_teams()
        return teams
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@router.post("/{team_id}/members/{user_id}")
async def add_team_member(team_id: str, user_id: str, user=Depends(verify_token)):
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Only admins can add team members")
    try:
        success = firestore_service.add_team_member(team_id, user_id)
        if success:
            return {"message": "Member added successfully"}
        else:
            raise HTTPException(status_code=400, detail="Failed to add member")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
