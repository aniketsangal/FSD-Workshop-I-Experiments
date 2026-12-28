# Experiment 7: MongoDB Database and Collection Setup

## Aim
To access MongoDB (locally or through MongoDB Atlas), create a database named `studentDB`, create a collection named `students`, insert a sample document, and verify it using `mongosh`.

## Objectives
- Understand MongoDB database, collection, and document concepts.
- Connect to MongoDB using `mongosh` or MongoDB Atlas tools.
- Create and inspect `studentDB.students`.

## Files
- `setup-studentdb.js` — `mongosh` script that creates `studentDB`, creates the `students` collection, inserts a sample student document, and displays databases, collections, and documents.

## Setup Options

### Option A — MongoDB Atlas
1. Sign in to MongoDB Atlas and create a project and free cluster.
2. Create a database user with a strong password.
3. Add your IP address to the IP Access List.
4. Go to **Connect → Shell** and copy your `mongosh` connection command.
5. Run:
   ```bash
   mongosh "<YOUR_ATLAS_URI>" --file setup-studentdb.js
   ```

### Option B — Local MongoDB
1. Ensure the local MongoDB service (`mongod`) is running on port `27017`.
2. Run:
   ```bash
   cd Experiment-07-MongoDB-Setup
   mongosh "mongodb://127.0.0.1:27017" --file setup-studentdb.js
   ```

## Interactive `mongosh` Commands
```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})
db.students.find()
show dbs
show collections
```

> **Note:** MongoDB only persists a database (so it appears in `show dbs`) after at least one document is inserted. Never commit real Atlas credentials to GitHub.

## Result
Successfully created the `studentDB` database and `students` collection, inserted a sample student record, and verified persistence using `find()`, `show dbs`, and `show collections`.

## Screenshot
Save the `mongosh` output screenshot as `../output/Experiment-07.png`.
