# Final Implementation Plan: Team Task Manager

This document outlines the finalized requirements and workflow for the Team Task Manager application, covering both Member and Admin roles.

## 1. Member Role Pipeline

As a Member, the application provides a streamlined, view-only experience focused on assigned work and team collaboration.

### 1.1 Side Panel Visibility
Members have access to all primary navigation panels:
- **Dashboard**: Overview of personal progress and project status.
- **Projects**: List of assigned projects.
- **Tasks**: List of individual tasks assigned to the member.
- **Team**: Overview of team members and leadership.
- **Settings**: Personal profile and application preferences.

### 1.2 Projects Panel
- **Visibility**: Members see only the projects they are explicitly assigned to.
- **Empty State**: If no projects are assigned, a clear message "No projects are assigned to you" will be displayed.
- **Interaction**: Members can click on a project to view its "Specification" (the project board).
- **Permissions**: **Read-Only**. Members cannot create, delete, or modify project metadata or structure.
- **UI Indicator**: Active projects will feature a **green signal** (indicator) on the project card to show it is currently in progress.

### 1.3 Tasks Panel
- **Visibility**: Displays only tasks assigned directly to the current Member.
- **Information Display**:
    - **Project Title**: Clearly showing which project the task belongs to.
    - **Task Title**: Name of the specific task.
    - **Timeline**: Start and end dates/deadlines for the task.
- **Interaction**: View-only tracking of personal workload across different projects.

### 1.4 Team Panel
- **Visibility**: Shown when a member is part of a team/project.
- **Information Display**:
    - **Team Box**: A dedicated UI component showing team information.
    - **Leader**: Identification of the project/team leader.
    - **Members**: List of other team members.
- **Interaction**: **Read-Only**. Members can see who they are working with but cannot manage team composition.
- **UI Indicator**: If the user is currently active in the team, a **green signal** will be visible in the team box.

---

## 2. Admin Role Pipeline

The Admin role serves as the orchestrator of the platform, with full CRUD (Create, Read, Update, Delete) permissions across all entities.

### 2.1 Project & Team Creation
- **Capability**: Admins can create new Projects and define Teams from scratch.
- **User Selection Interface**:
    - When creating a project or team, a searchable list of **All Users** will be presented.
    - Admins can multi-select users to add as members.
    - Admins can designate a **Team Leader** for each team/project.
- **Implementation**:
    - **Frontend**: A "Create Project/Team" modal with a multi-select user component.
    - **Backend**: Endpoint to fetch all registered users from the `users` collection.

### 2.2 Task Management & Assignment
- **Capability**: Admins can create tasks within any project and assign them to specific users.
- **Workflow**:
    - Select Project -> Create Task -> Assign Member.
    - Admins see the full list of project members to choose an assignee.
- **Global Overview**: Admins can see all tasks across all projects in a unified view.

### 2.3 User Directory
- **Visibility**: Access to a comprehensive **Team Panel** showing all registered users, their roles, and current project involvements.
- **Action**: Direct ability to invite/add any user to any active project or team.

---

## 3. Implementation Strategy & Logic

### 3.1 Role-Based Access Control (RBAC)
- **Member Logic**: UI elements for "Create" or "Edit" will be conditionally hidden based on the `role` field in the user's data.
- **Admin Logic**: All management buttons (New Project, Add Task, Edit Team) will be enabled.

### 3.2 Dynamic Data Loading
- **Users Collection**: A central source of truth for all user metadata to facilitate selection in Admin modals.
- **Real-time Updates**: Use Firestore listeners to ensure the Admin sees the most recent user list and project statuses.

---

## 5. Database Schema (Firestore)

To ensure high performance and clean relationships, the following collection structure is proposed.

### 5.1 `users` (Collection)
- **Document ID**: `uid` (from Firebase Auth)
- **Fields**:
  - `email`: String
  - `fullName`: String
  - `role`: "admin" | "member"
  - `assignedProjects`: Array of project IDs (Denormalized for quick "My Projects" lookups)
  - `createdAt`: Timestamp

### 5.2 `projects` (Collection)
- **Document ID**: `projectId` (Auto-generated)
- **Fields**:
  - `name`: String
  - `description`: String
  - `status`: "active" | "completed" | "on-hold" (Active triggers the **Green Signal**)
  - `leaderId`: String (UID of the Admin/Team Leader)
  - `members`: Array of UIDs (List of all assigned users)
  - `deadline`: Timestamp
  - `createdAt`: Timestamp

### 5.3 `tasks` (Collection)
- **Document ID**: `taskId` (Auto-generated)
- **Fields**:
  - `projectId`: String (Parent project reference)
  - `projectTitle`: String (Denormalized for the Task Panel display)
  - `title`: String
  - `description`: String
  - `status`: "todo" | "in-progress" | "review" | "done"
  - `assignedTo`: String (UID of the Member)
  - `timeline`: Object { start: Timestamp, end: Timestamp }
  - `createdAt`: Timestamp

### 5.4 `teams` (Collection)
- **Document ID**: `teamId` (Auto-generated)
- **Fields**:
  - `name`: String
  - `leaderId`: String (UID)
  - `members`: Array of UIDs
  - `projectId`: String (Optional, if teams are project-specific)
  - `isActive`: Boolean (Triggers the **Green Signal** in Team panel)

---

## 7. Development Roadmap (3 Phases)

### Phase 1: Core Infrastructure & Admin Power
- **Database Setup**: Initialize the `users`, `projects`, `tasks`, and `teams` collections with the proposed schema.
- **User Directory**: Implement a service to fetch all registered users for Admin selection.
- **Admin Actions**: 
  - Build the "Create Project" modal with multi-user selection.
  - Build the "Create Team" modal with leader designation.
  - Build the "Create Task" modal with project-specific member assignment.
- **RBAC Foundation**: Secure backend routes to ensure only Admins can perform creation actions.

### Phase 2: Member Experience & Read-Only Logic
- **Project Filtering**: Update the Projects Page to filter by `members` array-contains for non-admin users.
- **Task Filtering**: Update the Tasks Page to show only tasks where `assignedTo` matches the current UID.
- **Read-Only Guards**: Implement UI guards to ensure Members cannot see "Edit" or "Delete" buttons on boards.
- **"Green Signal" Implementation**: Add the visual active status indicator to project and team cards.

### Phase 3: Polish & Real-time Integration
- **Real-time Sync**: Integrate Firestore listeners in Zustand stores for instant UI updates when statuses change.
- **UI/UX Refinement**: Apply premium glassmorphism styles, smooth transitions, and empty state illustrations.
- **Mobile Responsiveness**: Ensure the side panels and grids work seamlessly on smaller screens.
- **Final Walkthrough**: End-to-end testing of the Member and Admin pipelines.
