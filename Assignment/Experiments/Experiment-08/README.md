# Experiment 8 – MongoDB CRUD

In `mongosh`, run the following commands after selecting the database:
```javascript
use studentDB

// Insert 5 student records
db.students.insertMany([
  { name: "Aman", age: 21, course: "CSE" },
  { name: "Riya", age: 19, course: "CSE" },
  { name: "Neha", age: 22, course: "IT" },
  { name: "Karan", age: 18, course: "ECE" },
  { name: "Pragya", age: 20, course: "CSE" }
])

// Find students older than 20
db.students.find({ age: { $gt: 20 } })

// Update one student's age
db.students.updateOne(
  { name: "Aman" },
  { $set: { age: 22 } }
)

// Delete one student
db.students.deleteOne({ name: "Karan" })

// Display remaining records
db.students.find()
```
