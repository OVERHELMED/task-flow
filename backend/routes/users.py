from fastapi import APIRouter, HTTPException, Depends
from typing import List
from services.firestore_service import firestore_service
from utils.auth import verify_token

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/", response_model=List[dict])
async def get_users(user=Depends(verify_token)):
    try:
        # Check if user is admin
        user_data = firestore_service.get_document("users", user["uid"])
        if not user_data or user_data.get("role") != "admin":
            # For non-admins, maybe just return a limited list or error
            # For now, let's restrict to admins only for team management
            raise HTTPException(status_code=403, detail="Admin access required")
            
        users = firestore_service.get_all_users()
        return users
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@router.get("/me")
async def get_my_profile(user=Depends(verify_token)):
    try:
        user_data = firestore_service.get_document("users", user["uid"])
        if not user_data:
            raise HTTPException(status_code=404, detail="User not found")
        return user_data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/me")
async def update_profile(data: dict, user=Depends(verify_token)):
    try:
        # Only allow updating specific fields
        allowed_fields = ["fullName", "location"]
        update_data = {k: v for k, v in data.items() if k in allowed_fields}
        
        if not update_data:
            raise HTTPException(status_code=400, detail="No valid fields to update")
            
        firestore_service.update_document("users", user["uid"], update_data)
        return {"message": "Profile updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
