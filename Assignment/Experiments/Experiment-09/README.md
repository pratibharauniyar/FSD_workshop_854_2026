# Experiment 9 – Express + MongoDB REST API

1. Ensure MongoDB is running locally, or use your MongoDB Atlas URI.
2. Copy `.env.example` to `.env` and set `MONGO_URI`.
3. Run `npm run exp9`.
4. Test using Thunder Client or Postman at `http://localhost:3000`.

| Method | URL | Purpose |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Retrieve all students |
| PUT | `/students/:id` | Update a student by MongoDB ID |
| DELETE | `/students/:id` | Delete a student by MongoDB ID |

Example POST JSON:
```json
{
  "name": "Pragya",
  "age": 21,
  "course": "CSE"
}
```
Copy the `_id` returned by POST and use it in the PUT and DELETE URLs.
