# Daymark — Full-Stack To-Do Application

A React + Express + MongoDB task manager with JWT authentication, protected routes, and task CRUD.

## Requirements
- Node.js 18 or newer (Node.js 20 or 22 LTS recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Quick start on Windows (Git Bash or VS Code terminal)

### 1. Start the backend
Open a terminal in the project folder and run:

```bash
cd backend
npm install
npm run dev
```

**No manual JWT setup is required.** On first startup, the backend automatically creates `backend/.env` and generates a cryptographically random JWT secret. It also creates the default local MongoDB configuration. You should see a message that `.env` was created, followed by the MongoDB connection and API startup messages.

If you use MongoDB Atlas, stop the backend, open `backend/.env`, and replace `MONGODB_URI` with your Atlas connection string. Do not share or commit this file.

The API listens at `http://localhost:5001`. Check `http://localhost:5001/api/health` for `{ "status": "ok", "service": "todo-api" }`.

### 2. Start the frontend
Open a **second** terminal in the project folder:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The frontend already defaults to `http://localhost:5001/api`; `frontend/.env` is optional.

## Important startup notes
- Start MongoDB before the backend. If MongoDB is not running, the API cannot connect and will exit with a clear error.
- Run backend commands from the `backend` folder and frontend commands from the `frontend` folder.
- The backend loads its `.env` by an absolute path, so it works whether started from the backend folder or by its package script.
- The generated `backend/.env` is private and excluded from Git by `.gitignore`. Do not upload it to GitHub.
- If you delete `backend/.env`, the next backend startup automatically creates a fresh file and secret. Existing accounts' tokens will no longer be valid after the secret changes; simply sign in again.

## Authentication and token handling
- `POST /api/auth/signup` creates an account and returns a signed JWT.
- `POST /api/auth/login` verifies credentials and returns a JWT.
- The frontend keeps the access token in JavaScript memory and attaches `Authorization: Bearer <token>` through an Axios request interceptor.
- Refreshing the page clears the in-memory token, so the user must sign in again. This matches the assignment's memory-based token option.
- `GET /api/auth/me` and all `/api/tasks` endpoints require a valid token.

## API routes
| Method | Endpoint | Purpose | Authentication |
|---|---|---|---|
| POST | `/api/auth/signup` | Register | No |
| POST | `/api/auth/login` | Sign in | No |
| GET | `/api/auth/me` | Current user | Bearer token |
| GET | `/api/tasks` | List the signed-in user's tasks | Bearer token |
| POST | `/api/tasks` | Create a task | Bearer token |
| PATCH | `/api/tasks/:id` | Update title, description, due date, or completion | Bearer token |
| DELETE | `/api/tasks/:id` | Delete a task | Bearer token |

Each task stores `title` (required, max 100 characters), `description`, `isCompleted` (boolean), and `dueDate`. Tasks are scoped to their owner; one user cannot read or modify another user's tasks.

## Project structure
```text
backend/
  config/env.js
  middleware/auth.js
  models/Task.js
  models/User.js
  routes/auth.js
  routes/tasks.js
  server.js
frontend/
  src/components/
  src/pages/
  src/services/
  src/App.jsx
  src/main.jsx
```

## GitHub submission checklist
1. Create a public GitHub repository.
2. Upload the `backend` and `frontend` folders and this README.
3. Confirm `.env`, `node_modules`, and private credentials are excluded by `.gitignore`.
4. Open the repository in a signed-out/private browser window to verify public access.

This is an educational implementation. For production, add HTTPS, rate limiting, security headers, password-reset/email-verification flows, automated tests, and a secure HttpOnly-cookie strategy if required by the deployment threat model.
