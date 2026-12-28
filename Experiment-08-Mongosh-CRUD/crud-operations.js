// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run using: mongosh "mongodb://127.0.0.1:27017" --file crud-operations.js

db = db.getSiblingDB('studentDB');
print(`Switched to db ${db.getName()}`);

// Start with a clean collection for repeatable lab execution
db.students.deleteMany({});

// 1. CREATE: Insert five student documents
const insertResult = db.students.insertMany([
  { rollNo: 'CSE101', name: 'Aarav', age: 20, branch: 'CSE' },
  { rollNo: 'CSE102', name: 'Diya', age: 21, branch: 'CSE' },
  { rollNo: 'CSE103', name: 'Kabir', age: 22, branch: 'IT' },
  { rollNo: 'CSE104', name: 'Meera', age: 19, branch: 'ECE' },
  { rollNo: 'CSE105', name: 'Rohan', age: 23, branch: 'IT' },
]);
print('\nAfter insertMany(): five documents inserted.');
printjson(insertResult);

// 2. READ: Display all student records
print('\nAll students:');
printjson(db.students.find().toArray());

// 3. READ with comparison operator: age > 20
print('\nQuery: db.students.find({ age: { $gt: 20 } })');
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 4. UPDATE: Select CSE102, update age to 22 using $set
print('\nBefore update (CSE102):');
printjson(db.students.findOne({ rollNo: 'CSE102' }));

const updateResult = db.students.updateOne(
  { rollNo: 'CSE102' },
  { $set: { age: 22 } }
);
print('\nAfter updateOne():');
printjson(updateResult);

print('\nUpdated document (CSE102):');
printjson(db.students.findOne({ rollNo: 'CSE102' }));

// 5. DELETE: Select CSE104 and delete one document
print('\nDocument selected for deletion (CSE104):');
printjson(db.students.findOne({ rollNo: 'CSE104' }));

const deleteResult = db.students.deleteOne({ rollNo: 'CSE104' });
print('\nAfter deleteOne():');
printjson(deleteResult);

// 6. VERIFY remaining records
print('\nRemaining documents in studentDB.students:');
const remaining = db.students.find().toArray();
printjson(remaining);
print(`\nFinal collection contains ${remaining.length} student documents.`);
