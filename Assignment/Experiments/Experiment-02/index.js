const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "student.txt");

// CREATE
fs.writeFileSync(filePath, "Name: Pragya\nCourse: B.Tech CSE\n");
console.log("File created.");

// READ
const data = fs.readFileSync(filePath, "utf8");
console.log("File content:\n" + data);

// UPDATE (append content)
fs.appendFileSync(filePath, "Subject: Node.js\n");
console.log("File updated.");

// READ updated file
console.log("Updated content:\n" + fs.readFileSync(filePath, "utf8"));

// DELETE
fs.unlinkSync(filePath);
console.log("File deleted.");
