# Role-Based Access Control (RBAC) Policy

This document defines the permissions and access levels for the two primary user roles in the **Team Task Manager** application.

---

## 1. Admin Role (Full Control)
The Admin role is designed for project leads and organization managers.

### Project Management
- [x] Create new projects.
- [x] Edit project metadata (name, description, deadlines).
- [x] Archive or delete projects.
- [x] View all projects across the organization.

### Task Management
- [x] Create and assign tasks to any team member.
- [x] Set and modify task priorities and deadlines.
- [x] Move any task across status columns.
- [x] Delete any task.

### User & Team Management
- [x] Invite new users to the organization.
- [x] Assign and change user roles (e.g., promote Member to Admin).
- [x] Remove users from projects or the organization.

### Dashboard & Analytics
- [x] Access full team performance metrics.
- [x] View progress reports for all active projects.

---

## 2. Member Role (Collaborator)
The Member role is designed for individual contributors focusing on task execution.

### Project Management
- [x] View projects they are specifically assigned to.
- [ ] **RESTRICTED**: Cannot create, edit, or delete projects.

### Task Management
- [x] Update status of tasks assigned to them (e.g., "In Progress" to "Completed").
- [x] Add comments and attachments to tasks.
- [ ] **RESTRICTED**: Cannot create new tasks.
- [ ] **RESTRICTED**: Cannot assign tasks to other members.
- [ ] **RESTRICTED**: Cannot delete tasks.

### User & Team Management
- [x] View the list of team members in their projects.
- [ ] **RESTRICTED**: Cannot invite or remove users.
- [ ] **RESTRICTED**: Cannot change user roles.

### Dashboard & Analytics
- [x] View personal task queue and upcoming deadlines.
- [x] View project progress for projects they belong to.

---

## 3. Implementation Strategy (Frontend)

| Feature | Admin View | Member View |
| :--- | :--- | :--- |
| **Sidebar** | Shows "Invite Team" and "Project Settings" | Hidden |
| **Project List** | Shows "Create Project" button (+) | Hidden |
| **Task Detail** | Full edit mode + Assignee dropdown | Read-only with Status & Comment access |
| **Dashboard** | Team-wide analytics charts | Personal workload overview |
