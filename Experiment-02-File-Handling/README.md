# Experiment 2: File and Directory CRUD Operations Using the Node.js `fs` Module

## Aim
To perform Create, Read, Update, and Delete (CRUD) operations on files and directories asynchronously using the Node.js `fs/promises` module with `try/catch` error handling.

## Objectives
- Use asynchronous promise-based file-system methods.
- Create, read, append/update, and delete a text file (`notes.txt`).
- Create, list, rename, and delete a directory (`demo-dir`).
- Handle file-system errors gracefully with `try/catch`.

## Files
- `file-crud.js` — Performs file CRUD operations on `notes.txt`.
- `dir-crud.js` — Performs directory CRUD operations (`mkdir`, `readdir`, `rename`, `rm`).
- `package.json` — Node.js project manifest.

## Steps to Run
```bash
cd Experiment-02-File-Handling
node file-crud.js
node dir-crud.js
```
Or using npm:
```bash
npm start
npm run dir
```

## Expected Output (`file-crud.js`)
```text
File created.
Original content:
FSD Workshop-I

Updated content:
FSD Workshop-I
Learning Node.js file system module.

File deleted.

Verification: notes.txt is no longer present after the program completes.
```

> **Tip:** To inspect `notes.txt` manually, temporarily comment out the `fs.unlink(filePath)` statement.

## Result
Successfully created, read, updated (appended), and deleted a text file as well as a directory using Node.js asynchronous `fs/promises` APIs with proper error handling.

## Screenshot
Save the terminal output screenshot as `../output/Experiment-02.png`.
