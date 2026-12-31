# Experiment 7 – Create database and collection

## Option A: MongoDB Shell (`mongosh`)
Open a terminal and start `mongosh`, then run:
```javascript
use studentDB
db.createCollection("students")
show dbs
show collections
```

MongoDB creates the database physically after data is inserted. To insert one sample record:
```javascript
db.students.insertOne({ name: "Aman", age: 21, course: "CSE" })
```

## Option B: MongoDB Compass
1. Connect to your local MongoDB or Atlas connection.
2. Click **Create Database**.
3. Database name: `studentDB`.
4. Collection name: `students`.
5. Click **Create Database**.
