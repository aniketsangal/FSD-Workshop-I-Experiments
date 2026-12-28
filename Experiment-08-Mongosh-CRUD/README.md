# Experiment 8: MongoDB CRUD Operations Using `mongosh`

## Aim
To perform Create, Read, Update, and Delete (CRUD) operations on `studentDB.students` using `mongosh`: insert five student records, find students older than 20 (`$gt`), update a student's age using `$set`, and delete one student.

## Objectives
- Insert multiple documents with `insertMany()`.
- Retrieve records using comparison operator `$gt`.
- Update a specific field using `updateOne()` with `$set`.
- Delete a selected document using `deleteOne()`.

## Files
- `crud-operations.js` — Repeatable `mongosh` script executing all CRUD steps and printing verification outputs.

## Steps to Run
With local MongoDB running:
```bash
cd Experiment-08-Mongosh-CRUD
mongosh "mongodb://127.0.0.1:27017" --file crud-operations.js
```
Or with MongoDB Atlas:
```bash
mongosh "<YOUR_ATLAS_URI>" --file crud-operations.js
```

## Expected Output Summary
- `insertMany()` inserts 5 documents (`CSE101`–`CSE105`).
- `db.students.find({ age: { $gt: 20 } })` returns `Diya` (21), `Kabir` (22), and `Rohan` (23).
- `updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } })` reports `matchedCount: 1, modifiedCount: 1`.
- `deleteOne({ rollNo: "CSE104" })` reports `deletedCount: 1`.
- Final `find()` returns 4 remaining student documents.

## Result
Successfully performed multi-document insertion, conditional querying (`$gt`), field updates (`$set`), and single-document deletion in MongoDB using `mongosh`.

## Screenshot
Save the `mongosh` terminal output screenshot as `../output/Experiment-08.png`.
