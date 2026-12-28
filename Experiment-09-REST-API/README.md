# Experiment 9: Developing a REST API Using Express and MongoDB

## Aim
To build a RESTful CRUD API for managing student records using Express.js, Mongoose, and MongoDB with environment variables (`dotenv`) and proper error handling.

## Objectives
- Connect an Express application to MongoDB using Mongoose.
- Define a validated Mongoose schema and model (`Student`).
- Implement `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.
- Handle invalid IDs (`400`), validation errors (`400`), duplicates (`409`), and missing records (`404`).

## Files
- `server.js` — Express application, MongoDB connection, and REST API routes.
- `models/Student.js` — Mongoose `Student` schema and model.
- `.env.example` — Environment variable template (`PORT`, `MONGODB_URI`).
- `package.json` — ES module project manifest.
- `package-lock.json` — Locked dependency versions.

## Steps to Run
1. Install dependencies:
   ```bash
   cd Experiment-09-REST-API
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `MONGODB_URI` (local MongoDB or Atlas URI). **Do not commit `.env`.**
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint | Sample Body | Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | — | `200 OK` |
| `POST` | `/students` | `{ "rollNo": "CSE201", "name": "Anaya", "age": 20, "branch": "CSE" }` | `201 Created` |
| `GET` | `/students` | — | `200 OK` |
| `PUT` | `/students/:id` | `{ "age": 21 }` | `200 OK` |
| `DELETE` | `/students/:id` | — | `200 OK` |

## Result
Successfully developed a MongoDB-backed Express REST API with Mongoose schema validation, environment-based configuration, and structured HTTP status codes.

## Screenshots
Save Postman screenshots in `../output/`:
- `Experiment-09-POST.png`
- `Experiment-09-GET.png`
- `Experiment-09-PUT.png`
- `Experiment-09-DELETE.png`
