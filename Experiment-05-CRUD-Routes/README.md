# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
To implement HTTP routes handling `GET`, `POST`, `PUT`, and `DELETE` requests using the built-in Node.js `http` module with in-memory JSON CRUD operations.

## Objectives
- Identify common HTTP methods and their purposes.
- Read, parse, and validate JSON request bodies.
- Implement in-memory CRUD routing with appropriate HTTP status codes (`200`, `201`, `400`, `404`).

## Files
- `server.js` — Built-in HTTP server implementing `/students` CRUD endpoints.
- `package.json` — Node.js project manifest.

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```

## API Endpoints

| Method | Endpoint | Body (JSON) | Success Status |
| :--- | :--- | :--- | :---: |
| `GET` | `/students` | — | `200 OK` |
| `POST` | `/students` | `{ "name": "Diya", "age": 21 }` | `201 Created` |
| `PUT` | `/students/:id` | `{ "name": "Diya Sharma", "age": 22 }` | `200 OK` |
| `DELETE` | `/students/:id` | — | `200 OK` |

> **Note:** Records are stored in memory and reset whenever the server restarts. Replace `:id` with the numeric `id` returned by `POST /students`.

## Result
Successfully implemented `GET`, `POST`, `PUT`, and `DELETE` routes in pure Node.js with JSON parsing, input validation, and proper status codes (`200`, `201`, `400`, `404`).

## Screenshots
Save Postman screenshots in `../output/`:
- `Experiment-05-GET.png`
- `Experiment-05-POST.png`
- `Experiment-05-PUT.png`
- `Experiment-05-DELETE.png`
