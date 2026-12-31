# Node.js Practical Experiments 1–10

Open this folder in VS Code. Use Node.js and npm from the VS Code terminal.

## Initial setup
```bash
npm install
```

For MongoDB experiments (7–9), either run MongoDB locally or create a free MongoDB Atlas cluster. Put the connection string in a `.env` file for Experiment 9:
```env
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
PORT=3000
```
For Atlas, replace the local URI with your Atlas connection string. Do not upload `.env` to GitHub.

## Run experiments
```bash
npm run exp1
npm run exp2
npm run exp3
npm run exp4
npm run exp5
npm run exp6
npm run exp9
```
Experiments 7 and 8 are MongoDB shell commands; see their `README.md` files. Experiment 10 explains GitHub upload.

Stop a running server with `Ctrl+C`.

## Experiment summary
1. Custom EventEmitter, DOM-like events, and event loop order.
2. File CRUD using `fs`.
3. Basic HTTP server and response headers/status.
4. GraphQL API with Express.
5. Native Node.js GET, POST, PUT and DELETE routes.
6. Express routes serving separate HTML files using `fs`.
7. Create `studentDB` and `students`.
8. Insert, find, update and delete student records.
9. Express + MongoDB student REST API.
10. Push project to GitHub with README and `.gitignore`.
