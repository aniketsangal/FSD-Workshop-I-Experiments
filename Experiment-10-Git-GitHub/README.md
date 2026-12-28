# Experiment 10: Version Control and GitHub Submission

## Aim
To push the MongoDB and Express REST API project (from [Experiment 9](../Experiment-09-REST-API/)) to GitHub with a clean folder structure, a proper `README.md`, `.env.example`, and `.gitignore` — without committing secrets or `node_modules/`.

## Objectives
- Explain repository, commit, branch, and remote.
- Initialize and manage a local Git repository.
- Push a Node.js + Express + MongoDB project to GitHub without exposing secrets.
- Document project setup, environment variables, and API endpoints clearly.

## Repository Link
[`https://github.com/aniketsangal/FSD-Workshop-I-Experiments`](https://github.com/aniketsangal/FSD-Workshop-I-Experiments)

## Files in This Folder
- `README.md` — Experiment documentation and verification checklist.
- `.gitignore` — Sample ignore rules excluding `node_modules/` and `.env`.
- `.env.example` — Template containing variable names only (no real credentials).
- `git-commands-reference.md` — Concise reference table of Git commands.

## Clean Project Structure (Experiment 9)
```text
Experiment-09-REST-API/
|-- models/
|   `-- Student.js
|-- .env.example
|-- package.json
|-- package-lock.json
|-- README.md
`-- server.js
```

## Steps Performed
```bash
git clone https://github.com/aniketsangal/FSD-Workshop-I-Experiments.git
cd FSD-Workshop-I-Experiments
git checkout -B main
git add .
git commit -m "Experiment 09: REST API using Express and MongoDB"
git push -u origin main
```

## Security Verification Checklist
- [x] `.gitignore` excludes `node_modules/` and `.env`.
- [x] Only `.env.example` (no real passwords or Atlas URIs) is committed.
- [x] Every experiment is committed and pushed sequentially with clear commit messages.
- [x] Root and per-experiment `README.md` files document setup and usage.

## Note on Exposed Secrets
If a `.env` file or secret is ever accidentally committed, simply deleting it in a later commit does **not** erase it from Git history. Rotate/revoke the exposed credential immediately and rewrite Git history to remove it.

## Result
Successfully pushed the Express and MongoDB REST API project along with sequential experiment commits to GitHub with a clean structure, `.gitignore`, `.env.example`, and complete documentation.

## Screenshot
Save the GitHub repository page screenshot showing the clean structure, `README.md`, and `.gitignore` as `../output/Experiment-10.png`.
