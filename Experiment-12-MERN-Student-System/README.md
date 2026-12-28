# Experiment 12: Student Management System Using MERN, Docker and Render (Value Added)

## Aim
To build a full-stack Student Management System using React (Vite), Express.js, and MongoDB (Mongoose), containerize both frontend and backend with Docker, and configure deployment on Render.

## Objectives
- Design a full-stack application with separate `frontend/` and `backend/` layers.
- Build React components to list, add, edit, and delete student records.
- Integrate React with Express REST APIs using `fetch()` and `import.meta.env.VITE_API_BASE_URL`.
- Containerize the stack with Docker and prepare Render deployment configuration (`render.yaml`).

## Structure
```text
Experiment-12-MERN-Student-System/
|-- backend/
|   |-- models/Student.js
|   |-- server.js
|   |-- Dockerfile
|   |-- .dockerignore
|   |-- .env.example
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- components/StudentForm.jsx
|   |   |-- components/StudentList.jsx
|   |   |-- services/studentService.js
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- Dockerfile
|   |-- .dockerignore
|   |-- .env.example
|   |-- nginx.conf
|   |-- index.html
|   |-- vite.config.js
|   `-- package.json
|-- docker-compose.yml
|-- render.yaml
`-- README.md
```

## Run Locally (Two Terminals)

### 1. Backend
```bash
cd Experiment-12-MERN-Student-System/backend
npm install
cp .env.example .env   # set MONGODB_URI (local or Atlas)
npm run dev
```
Runs at `http://localhost:5000` (health check: `GET /health` → `{ "status": "ok" }`).

### 2. Frontend
```bash
cd Experiment-12-MERN-Student-System/frontend
npm install
cp .env.example .env   # VITE_API_BASE_URL=http://localhost:5000
npm run dev
```
Runs at `http://localhost:5173`.

## Run with Docker Compose
```bash
cd Experiment-12-MERN-Student-System
docker compose up --build
```
- Frontend: `http://localhost:8080`
- Backend API: `http://localhost:5000/api/students`
- Health Check: `http://localhost:5000/health`

## Deploy on Render
1. Push this repository to GitHub.
2. In Render, choose **New → Blueprint** and select this repository (`render.yaml` defines `sms-backend` and `sms-frontend`).
3. Set environment variables in the Render dashboard:
   - **`sms-backend`**: `MONGODB_URI` (your MongoDB Atlas URI), `CLIENT_ORIGIN` (your deployed frontend URL), `PORT=5000`.
   - **`sms-frontend`**: `VITE_API_BASE_URL` (your deployed backend URL).
4. Trigger a deploy and verify adding, editing, and deleting students persists across page refreshes.

> **Security Note:** Never place secrets inside `VITE_*` variables because Vite embeds them in the client bundle.

## API Endpoints

| Method | Endpoint | Status |
| :--- | :--- | :---: |
| `GET` | `/health` | `200 OK` |
| `GET` | `/api/students` | `200 OK` |
| `POST` | `/api/students` | `201 Created` |
| `PUT` | `/api/students/:id` | `200 OK` |
| `DELETE` | `/api/students/:id` | `200 OK` |

## Result
Successfully developed a containerized full-stack MERN Student Management System with full CRUD operations, Dockerfiles, Docker Compose orchestration, and Render deployment configuration.

## Screenshot
Save screenshots of the running Student Management System UI and backend `/health` + API verification as `../output/Experiment-12.png`.
