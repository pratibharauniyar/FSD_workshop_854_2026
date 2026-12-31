const http = require("http");

let students = [
  { id: 1, name: "Aman" },
  { id: 2, name: "Riya" }
];

function sendJSON(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost:3002");

  if (req.method === "GET" && url.pathname === "/students") {
    return sendJSON(res, 200, students);
  }

  if (req.method === "POST" && url.pathname === "/students") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const student = JSON.parse(body || "{}");
      student.id = Date.now();
      students.push(student);
      sendJSON(res, 201, student);
    });
    return;
  }

  const match = url.pathname.match(/^\/students\/(\d+)$/);
  if (match && req.method === "PUT") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const id = Number(match[1]);
      const index = students.findIndex(s => s.id === id);
      if (index === -1) return sendJSON(res, 404, { message: "Student not found" });
      students[index] = { ...students[index], ...JSON.parse(body || "{}"), id };
      sendJSON(res, 200, students[index]);
    });
    return;
  }

  if (match && req.method === "DELETE") {
    const id = Number(match[1]);
    const oldLength = students.length;
    students = students.filter(s => s.id !== id);
    if (students.length === oldLength) return sendJSON(res, 404, { message: "Student not found" });
    return sendJSON(res, 200, { message: "Student deleted" });
  }

  sendJSON(res, 404, { message: "Route not found" });
});

server.listen(3002, () => console.log("API running at http://localhost:3002"));
