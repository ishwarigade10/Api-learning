# Student CRUD API using Express.js

A simple REST API built using **Node.js** and **Express.js** to understand the basics of backend development and CRUD (Create, Read, Update, Delete) operations.

This project stores student data in an in-memory array and demonstrates how REST APIs work using different HTTP methods.

---

## 🚀 Features

- Read all students (GET)
- Add a new student (POST)
- Update an existing student (PUT)
- Delete a student (DELETE)
- JSON request and response handling
- Built using Express.js

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- Postman (API Testing)

---

## 📂 Project Structure

Student-CRUD-API/
│
├── node_modules/
├── package.json
├── package-lock.json
├── server.js
└── README.md

Server runs at
http://localhost:3000


# 📌 API Endpoints

## 1️⃣ Home Route

### GET /

Returns a welcome message.

Response

text
Hello API World


---

## 2️⃣ Get All Students

### GET /students

Returns all students.

Example Response

```json
[
    {
        "name": "Rahul"
    },
    {
        "name": "Ishwari"
    }
]
```

---

## 3️⃣ Add Student

### POST /students

Request Body

```json
{
    "name": "Rahul"
}
```

Response

```json
{
    "message": "Student received successfully",
    "students": [
        {
            "name": "Rahul"
        }
    ]
}
```

---

## 4️⃣ Update Student

### PUT /students/:id

Example URL

```
PUT /students/0
```

Request Body

```json
{
    "name": "Rahul Sharma"
}
```

Response

```json
{
    "message": "Student updated successfully",
    "students": [
        {
            "name": "Rahul Sharma"
        }
    ]
}
```

---

## 5️⃣ Delete Student

### DELETE /students/:id

Example URL

```
DELETE /students/0
```

Response

```json
{
    "message": "Student deleted successfully",
    "students": []
}
```

---

# 🧠 CRUD Operations

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| GET | /students | Retrieve all students |
| POST | /students | Add a new student |
| PUT | /students/:id | Update student details |
| DELETE | /students/:id | Delete a student |

---

## 📖 Learning Outcomes

This project helped in understanding:

- REST API fundamentals
- Express.js routing
- HTTP methods (GET, POST, PUT, DELETE)
- Request parameters (`req.params`)
- Request body (`req.body`)
- JSON responses (`res.json()`)
- Middleware (`express.json()`)
- Testing APIs using Postman

---

## ⚠️ Note

This project stores data in an in-memory array.

All data will be lost whenever the server is restarted.

The next version of this project will integrate **MongoDB** to store data permanently.

