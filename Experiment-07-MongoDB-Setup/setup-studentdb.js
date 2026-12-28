// Experiment 7: MongoDB Database and Collection Setup
// Run using: mongosh < setup-studentdb.js
// Or with a custom URI: mongosh "mongodb://127.0.0.1:27017" --file setup-studentdb.js

db = db.getSiblingDB('studentDB');
print(`Switched to db ${db.getName()}`);

// Create students collection (skip error if it already exists)
if (!db.getCollectionNames().includes('students')) {
  printjson(db.createCollection('students'));
} else {
  print('Collection "students" already exists.');
}

// Insert one sample student document so studentDB is persisted and visible
const insertResult = db.students.insertOne({
  rollNo: 'CSE001',
  name: 'Aarav Sharma',
  age: 20,
  branch: 'CSE',
});
printjson(insertResult);

// Verify database, collections, and documents
try {
  print('\nDatabases:');
  printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));
} catch (err) {
  print('\nDatabases: (listDatabases skipped — ' + err.message + ')');
}

print('\nCollections in studentDB:');
printjson(db.getCollectionNames());

print('\nDocuments in studentDB.students:');
printjson(db.students.find().toArray());
