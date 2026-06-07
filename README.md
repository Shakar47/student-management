# Student Management System

A web application built with **Node.js** and the **Express.js framework** as part of SCSJ4383 Software Construction – Assignment 2.

---

## Framework Used
- **Express.js** — Web application framework for Node.js
- **EJS** — Embedded JavaScript templating engine

---

## 5 Functionalities

| # | Functionality | Route | Type |
|---|---|---|---|
| 1 | View All Students | `GET /` | Web (HTML) |
| 2 | View One Student | `GET /student/:id` | Web (HTML) |
| 3 | Add a Student | `GET /add` + `POST /add` | Web (HTML) |
| 4 | Edit a Student | `GET /edit/:id` + `POST /edit/:id` | Web (HTML) |
| 5 | Delete a Student | `POST /delete/:id` | Web (HTML) |

---

## 2 RESTful Web Services

| Method | Endpoint | Description | Returns |
|---|---|---|---|
| GET | `/api/students` | Retrieve all students | JSON array |
| POST | `/api/students` | Create a new student | JSON object |

### REST API Examples

**GET /api/students**
```
curl http://localhost:3000/api/students
```

**POST /api/students**
```
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aland Haval","matric":"A22EC0099","course":"Software Engineering","gpa":3.90}'
```

---

## How to Run

### 1. Clone the repository
```bash
git clone <your-github-url>
cd student-management
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the server
```bash
node app.js
```

### 4. Open in browser
```
http://localhost:3000
```

---

## Project Structure

```
student-management/
├── app.js              # Entry point, Express setup
├── data.js             # In-memory data store
├── routes/
│   ├── web.js          # HTML web routes (functionalities 1–5)
│   └── api.js          # RESTful API routes (functionalities REST 1–2)
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── index.ejs       # View all students
│   ├── detail.ejs      # View one student
│   ├── add.ejs         # Add student form
│   ├── edit.ejs        # Edit student form
│   └── 404.ejs         # Not found page
└── public/
    └── css/
        └── style.css   # Stylesheet
```
