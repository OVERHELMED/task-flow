# Implementation Plan: Team Task Manager (Python + Firebase)

This document outlines the architectural plan for the **Team Task Manager** built using a microservices architecture with Python and Firebase.

## 1. Architectural Rules
- **Microservices**: Decoupled Python services with independent responsibilities.
- **Frontend Structure**: Use `store`, `services`, and `hooks` folders for all logic.
- **Dumb Components**: UI components must be presentational (dumb); all business logic, API calls, and state management should reside in hooks, services, or the store.
- **No Inline CSS**: All styling must reside in external `.css` files.
- **No Inline Imports**: All dependencies must be imported at the top of the file.
- **Premium Aesthetics**: Glassmorphism, smooth animations, and a curated color palette.
- **Deployment**: Targeted for Railway.

---

## 2. Technology Stack

### Frontend (`/frontend`)
- **Framework**: React.js (Vite)
- **Styling**: Vanilla CSS (External files only)
- **State Management**: Zustand
- **Auth/Real-time**: Firebase SDK (Client-side)

### Services (`/services`)
Each service is an independent Python application.
1. **Project Service**: FastAPI app for project management and team association.
2. **Task Service**: FastAPI app for task lifecycle and progress tracking.
3. **API Gateway**: A central entry point (FastAPI or Nginx) to route requests.

### Database & Auth
- **Database**: Google Firebase Firestore (NoSQL).
- **Authentication**: Firebase Auth (Managed service).
- **Storage**: Firestore Collections (`projects`, `tasks`, `users`).

---

## 3. Service Breakdown (Python / FastAPI)

### Project Service
- **Responsibility**: Project creation, metadata, and member management.
- **Integration**: `firebase-admin` SDK for server-side Firestore access.
- **Endpoints**: `POST /projects`, `GET /projects`, `PATCH /projects/{id}`

### Task Service
- **Responsibility**: Task creation, assignment, and status updates.
- **Integration**: `firebase-admin` SDK.
- **Endpoints**: `POST /tasks`, `GET /tasks`, `PATCH /tasks/{id}`

---

## 4. UI/UX Design Goals
- **Modern UI**: Dark mode, deep purples/indigos, and high contrast accents.
- **Glassmorphism**: Semi-transparent task cards and navigation bars.
- **Transitions**: Smooth page transitions and hover effects using CSS.

---

## 5. Development Roadmap

### Phase 1: Environment & Firebase Setup
1. Create a Firebase Project and initialize Firestore/Auth.
2. Set up the `services/` directory with Python virtual environments.
3. Configure `firebase-admin` credentials for backend services.

### Phase 2: Core Microservices (Python)
1. Implement the **Project Service** with FastAPI.
2. Implement the **Task Service** with FastAPI.
3. Implement Role-Based Access Control (RBAC) logic within the services.

### Phase 3: Frontend & Integration
1. Initialize the React app with Vite.
2. Integrate Firebase Client SDK for Auth.
3. Build the Dashboard and connect to the Python microservices.

### Phase 4: Authentication & User Management
1. **Auth Service**: Implement `authService.ts` using Firebase SDK.
2. **User Data**: Store extra user details (name, etc.) in Firestore `users` collection upon signup.
3. **Roles**: Default role assigned in Firestore (e.g., 'pending' or 'member'), to be updated by admin.
4. **UI**: Create premium Login and Signup pages with validation.
5. **State**: Integrate Auth state into the global store or `useAuth` hook.

### Phase 5: Deployment
1. Containerize services using Docker (optional but recommended for Railway).
2. Deploy to **Railway** and configure environment variables.


