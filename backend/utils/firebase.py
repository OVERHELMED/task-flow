import os
import firebase_admin
from firebase_admin import credentials, firestore, auth
from dotenv import load_dotenv

# Ensure env vars are loaded
load_dotenv()

_db = None

def init_firebase():
    global _db
    if not firebase_admin._apps:
        cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH")
        if cred_path and os.path.exists(cred_path):
            cred = credentials.Certificate(cred_path)
            firebase_admin.initialize_app(cred)
            _db = firestore.client()
            print("Firebase Admin initialized successfully.")
        else:
            print(f"Warning: Firebase credentials not found at {cred_path}")
    else:
        _db = firestore.client()

def get_db():
    if _db is None:
        init_firebase()
    return _db
