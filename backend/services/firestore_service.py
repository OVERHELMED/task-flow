from datetime import datetime
from typing import List, Dict, Any, Optional
from utils.firebase import get_db

class FirestoreService:
    @property
    def db(self):
        return get_db()

    # --- Generic Operations ---
    def create_document(self, collection: str, data: Dict[str, Any], doc_id: Optional[str] = None):
        if doc_id:
            doc_ref = self.db.collection(collection).document(doc_id)
        else:
            doc_ref = self.db.collection(collection).document()
        
        doc_ref.set(data)
        return doc_ref.id

    def get_document(self, collection: str, doc_id: str) -> Optional[Dict[str, Any]]:
        doc = self.db.collection(collection).document(doc_id).get()
        if doc.exists:
            data = doc.to_dict()
            data['id'] = doc.id
            return data
        return None

    def update_document(self, collection: str, doc_id: str, data: Dict[str, Any]):
        self.db.collection(collection).document(doc_id).update(data)

    def delete_document(self, collection: str, doc_id: str):
        self.db.collection(collection).document(doc_id).delete()

    # --- Project Specific ---
    def get_user_projects(self, user_uid: str) -> List[Dict[str, Any]]:
        query = self.db.collection("projects").where("members", "array_contains", user_uid).stream()
        projects = []
        for doc in query:
            data = doc.to_dict()
            data["id"] = doc.id
            projects.append(data)
        return projects

    def get_all_projects(self) -> List[Dict[str, Any]]:
        query = self.db.collection("projects").stream()
        projects = []
        for doc in query:
            data = doc.to_dict()
            data["id"] = doc.id
            projects.append(data)
        return projects

    # --- Task Specific ---
    def get_project_tasks(self, project_id: str) -> List[Dict[str, Any]]:
        query = self.db.collection("tasks").where("projectId", "==", project_id).stream()
        tasks = []
        for doc in query:
            data = doc.to_dict()
            data["id"] = doc.id
            tasks.append(data)
        return tasks

    def delete_project_tasks(self, project_id: str):
        batch = self.db.batch()
        query = self.db.collection("tasks").where("projectId", "==", project_id).stream()
        for doc in query:
            batch.delete(doc.reference)
        batch.commit()

    def get_project_members(self, project_id: str) -> List[Dict[str, Any]]:
        project = self.get_document("projects", project_id)
        if not project:
            return []
        
        member_ids = project.get("members", [])
        members = []
        for uid in member_ids:
            user = self.get_document("users", uid)
            if user:
                members.append({
                    "uid": user["uid"],
                    "fullName": user.get("fullName", "Unknown"),
                    "email": user.get("email", "")
                })
        return members

    def get_user_tasks(self, user_uid: str) -> List[Dict[str, Any]]:
        query = self.db.collection("tasks").where("assigneeIds", "array_contains", user_uid).stream()
        tasks = []
        for doc in query:
            data = doc.to_dict()
            data["id"] = doc.id
            tasks.append(data)
        return tasks

    # --- User Management ---
    def get_all_users(self) -> List[Dict[str, Any]]:
        docs = self.db.collection("users").stream()
        users = []
        for doc in docs:
            data = doc.to_dict()
            users.append({
                "uid": data["uid"],
                "fullName": data.get("fullName", "Unknown"),
                "email": data.get("email", ""),
                "role": data.get("role", "member")
            })
        return users

    def add_project_member(self, project_id: str, member_uid: str) -> bool:
        project_ref = self.db.collection("projects").document(project_id)
        project = project_ref.get()
        if not project.exists:
            return False

    def add_team_member(self, team_id: str, user_uid: str) -> bool:
        try:
            team_ref = self.db.collection("teams").document(team_id)
            team_ref.update({
                "members": firestore.ArrayUnion([user_uid])
            })
            return True
        except Exception as e:
            print(f"Error adding team member: {e}")
            return False
        
        current_members = project.to_dict().get("members", [])
        if member_uid not in current_members:
            current_members.append(member_uid)
            project_ref.update({"members": current_members})
        return True

    # --- Team Specific ---
    def create_team(self, data: Dict[str, Any]) -> str:
        return self.create_document("teams", data)

    def get_user_teams(self, user_uid: str) -> List[Dict[str, Any]]:
        query = self.db.collection("teams").where("members", "array_contains", user_uid).stream()
        teams = []
        for doc in query:
            data = doc.to_dict()
            data["id"] = doc.id
            teams.append(data)
        return teams

    def get_all_teams(self) -> List[Dict[str, Any]]:
        docs = self.db.collection("teams").stream()
        teams = []
        for doc in docs:
            data = doc.to_dict()
            data["id"] = doc.id
            teams.append(data)
        return teams

# Singleton instance
firestore_service = FirestoreService()
