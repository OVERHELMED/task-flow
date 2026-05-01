from fastapi import HTTPException, Header, Depends
from firebase_admin import auth
from utils.firebase import get_db

async def verify_token(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    
    token = authorization.split("Bearer ")[1]
    try:
        decoded_token = auth.verify_id_token(token)
        uid = decoded_token["uid"]
        
        # Fetch user role and data from Firestore
        db = get_db()
        user_doc = db.collection("users").document(uid).get()
        if user_doc.exists:
            user_data = user_doc.to_dict()
            decoded_token.update(user_data)
        else:
            # If user doesn't exist in Firestore, default to member or raise error
            decoded_token["role"] = "member"
            
        return decoded_token
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {str(e)}")
