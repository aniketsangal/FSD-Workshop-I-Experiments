# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

## Aim
To write a `Dockerfile` and `.dockerignore` for the Node.js + Express + MongoDB Student REST API, build a Docker image, and run the application inside a container using environment variables.

## Objectives
- Explain Docker image, container, `Dockerfile`, and port mapping.
- Build a production-ready Docker image using `npm ci --omit=dev`.
- Pass `PORT` and `MONGODB_URI` securely at runtime (never hardcoded in the `Dockerfile`).
- Orchestrate the API and MongoDB together using Docker Compose.

## Files
- `Dockerfile` — Multi-layer Node.js 20 Alpine image definition.
- `.dockerignore` — Excludes `node_modules`, `.env`, `.git`, and logs from the build context.
- `docker-compose.yml` — Runs `mongo:7` and `fsd-student-api` together locally.
- `server.js` — Express + Mongoose Student REST API.
- `models/Student.js` — Mongoose `Student` schema and model.
- `.env.example` — Environment variable template.
- `package.json` & `package-lock.json` — Dependencies and locked versions.

## Steps to Run (Requires Docker Desktop)

### Option A — Using `docker build` and `docker run`
```bash
cd Experiment-11-Docker
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="<YOUR_MONGODB_URI>" fsd-student-api
```
Verify:
```bash
docker ps
docker logs student-api
curl http://localhost:3000/
```
Stop & clean up:
```bash
docker stop student-api && docker rm student-api
```

### Option B — Using Docker Compose (API + Local MongoDB Container)
```bash
cd Experiment-11-Docker
docker compose up --build
```
Open `http://localhost:3000/` (`Student API is running`) and test `/students`.

> **Security Note:** Never place a real database URI or password inside the `Dockerfile` or commit it to Git.

## Result
Successfully created a clean `Dockerfile`, `.dockerignore`, and `docker-compose.yml` configuration for containerizing the Node.js and MongoDB Student API.

## Screenshot
Save screenshots of `docker build`, `docker ps`, container logs, and browser response as `../output/Experiment-11.png`.
