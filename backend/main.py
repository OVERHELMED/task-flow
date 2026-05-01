import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import projects, tasks, users, teams
from utils.firebase import init_firebase
import firebase_admin

from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Firebase
init_firebase()

app = FastAPI(title="Team Task Manager API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(projects.router)
app.include_router(tasks.router)
app.include_router(users.router)
app.include_router(teams.router)

@app.get("/")
async def root():
    return {"message": "TaskFlow API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "firebase": "initialized" if firebase_admin._apps else "not initialized"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
