# Experiment 5
Run: `npm run exp5`. Test at `http://localhost:3002`.

Routes:
- `GET /students` – get all students
- `POST /students` – add a student (JSON body, e.g. `{"name":"Neha"}`)
- `PUT /students/:id` – update a student
- `DELETE /students/:id` – delete a student

This experiment uses Node's built-in `http` module. Data is stored in memory and resets when the server restarts. Use Postman or Thunder Client to send POST/PUT/DELETE requests.
