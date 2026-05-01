# Project Audit: Things Left to Make it Fully Functional

This document outlines the remaining tasks, loose ends, and potential problems identified during the final phase of development for the **Team Task Manager**.

## 1. Backend (FastAPI)

### 🚀 Missing Endpoints & Logic
- [x] **Profile Management**: Implement `PUT /users/me` to allow users to update their full name and location.
- [ ] **Team Deletion**: Implement `DELETE /teams/{team_id}` (Admin only).
- [ ] **Project Deletion Clean-up**: Ensure that deleting a project also deletes or archives associated tasks.
- [ ] **Task Comments**: Currently, there is no way to discuss tasks. Adding a `comments` array to the `Task` model would improve collaboration.
- [ ] **Role Management**: Implement an endpoint for Admins to promote/demote other users' roles securely.

### 🛡️ Security & Optimization
- [ ] **Global RBAC Audit**: Double-check that all sensitive routes (POST/DELETE) in `projects.py`, `teams.py`, and `tasks.py` strictly verify `user["role"] == "admin"`.
- [ ] **Database Indexes**: Ensure Firestore has composite indexes for complex queries (e.g., filtering tasks by project AND status).
- [ ] **Input Validation**: Use Pydantic's `Field` to enforce min/max lengths for project/task names to prevent database bloat.

---

## 2. Frontend (React + TS)

### 🎨 UI/UX Polish
- [x] **Mobile Navigation**: Implement a "Hamburger" toggle for the sidebar.
- [x] **Global Search**: The search bar in the `TopNavbar` is now linked to a global search service.
- [x] **Toast Notifications**: Replaced standard `window.alert()` with `react-hot-toast`.
- [ ] **Date Pickers**: Replace text inputs for "Deadlines" with a proper date picker component.
- [ ] **Loading Skeletons**: Implement skeleton screens for the Dashboard and Board views.

### ⚙️ Missing Functionality
- [ ] **Notification Center**: Make the `Bell` icon functional.
- [x] **Profile Page Actions**: Linked the "Save Changes" button in Settings to the backend.
- [ ] **Task Detail View**: Clicking a task card should open a detailed modal/view.

---

## 3. Deployment & Environment

- [ ] **Environment Variables**:
    - Backend: Ensure `FIREBASE_CREDENTIALS` is handled via secret management in production.
    - Frontend: Replace `http://localhost:8000` with `import.meta.env.VITE_API_URL`.
- [ ] **CORS Configuration**: Update `main.py` to allow only the production frontend domain instead of `["*"]`.
- [ ] **Error Boundaries**: Add React Error Boundaries to catch and display graceful fallback UI if a component crashes.

---

## ⚠️ Potential Problems & Risks
1. **Real-time Listener Cost**: As the number of tasks/projects grows, the `onSnapshot` listeners in `useRealtimeSync` might increase Firestore read costs. Consider pagination for very large lists.
2. **Cold Starts**: If using serverless deployment for FastAPI (like Vercel or GCP Functions), the first request might be slow.
3. **Data Consistency**: Currently, adding a member to a team doesn't automatically add them to all team projects. Decide if this hierarchy should be strictly enforced.

---

## 📅 Next Phase Priority
1. **Mobile Menu & Navigation Fixes** (Crucial for usability)
2. **Toast Notifications** (Crucial for UX)
3. **Profile Edit Logic** (Completes the user lifecycle)
4. **Task Comments/Detail View** (Deepens the functional value)
