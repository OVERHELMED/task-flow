import os
import firebase_admin
from firebase_admin import auth, credentials, firestore
from dotenv import load_dotenv

# Load env
load_dotenv()

def add_mock_users():
    cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH")
    if not cred_path or not os.path.exists(cred_path):
        print(f"Error: Credentials not found at {cred_path}")
        return

    cred = credentials.Certificate(cred_path)
    if not firebase_admin._apps:
        firebase_admin.initialize_app(cred)
    
    db = firestore.client()

    mock_users = [
        {"email": "admin@taskflow.com", "fullName": "Admin User", "role": "admin", "password": "password123"},
        {"email": "john@taskflow.com", "fullName": "John Doe", "role": "member", "password": "password123"},
        {"email": "jane@taskflow.com", "fullName": "Jane Smith", "role": "member", "password": "password123"},
        {"email": "bob@taskflow.com", "fullName": "Bob Wilson", "role": "member", "password": "password123"},
    ]

    for user_data in mock_users:
        try:
            # 1. Create in Firebase Auth
            try:
                user = auth.get_user_by_email(user_data["email"])
                print(f"User {user_data['email']} already exists in Auth. Updating Firestore...")
                uid = user.uid
            except auth.UserNotFoundError:
                user = auth.create_user(
                    email=user_data["email"],
                    password=user_data["password"],
                    display_name=user_data["fullName"]
                )
                print(f"Created Auth user: {user_data['email']}")
                uid = user.uid

            # 2. Create in Firestore users collection
            db.collection("users").document(uid).set({
                "uid": uid,
                "email": user_data["email"],
                "fullName": user_data["fullName"],
                "role": user_data["role"],
                "createdAt": firestore.SERVER_TIMESTAMP,
                "assignedProjects": []
            })
            print(f"Successfully added/updated {user_data['fullName']} ({user_data['role']}) in Firestore.")

        except Exception as e:
            print(f"Error adding {user_data['email']}: {str(e)}")

if __name__ == "__main__":
    add_mock_users()
