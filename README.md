# 📚 Book REST API using Node.js and Express

## 🚀 Overview

A simple REST API to manage a list of books (in-memory storage). Supports basic CRUD operations with no database.

---

## 🧰 Tools Used

- Node.js
- Express.js
- Postman (for testing)

---

## 🔧 Setup Instructions

1. **Clone or create folder:**
   ```bash
   mkdir book-api && cd book-api
**2.Initialize Node.js:**

```bash
  npm init -y
**3.Install Express:**
npm install express
4.Create index.js and paste the full code provided.
5.Run the server:
node index.js

 API Endpoints
--------------

| Method | URL          | Description       |
| ------ | ------------ | ----------------- |
| GET    | `/books`     | Get all books     |
| POST   | `/books`     | Add a new book    |
| PUT    | `/books/:id` | Update book by ID |
| DELETE | `/books/:id` | Delete book by ID |
---------

Sample POST request body
-----------
{
  "title": "Deep Work",
  "author": "Cal Newport"
}


Example Output
------------
[
  {
    "id": 1,
    "title": "Atomic Habits",
    "author": "James Clear"
  },
  {
    "id": 2,
    "title": "The Alchemist",
    "author": "Paulo Coelho"
  }
]


👨‍💻 Author
Made with ❤️ by Sanjeet Kumar


---

## ✅ Final Steps

To run your API:

```bash
node index.js

Open Postman or browser to test:

http://localhost:3000/books
