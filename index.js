const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory book list
let books = [
  { id: 1, title: "Math", author: "RS Agarwal" },
  { id: 2, title: "Physics", author: "R.P Shing" },
  { id: 3, title: "Chemeisty", author: "Anjani Pandey" },
  { id: 4, title: "Biology", author: "Rakesh Verma" },
  { id: 5, title: "Hindi", author: "Deeraj Sir" }
];

// Maintain nextId globally
let nextId = books.length + 1;

// GET /books – Get all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST /books – Add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: "Title and Author are required" });
  }

  const newBook = {
    id: nextId++,
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id – Update a book by ID
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;

  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  if (title) book.title = title;
  if (author) book.author = author;

  res.status(200).json(book);
});

// DELETE /books/:id – Delete a book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);

  const bookExists = books.some(b => b.id === bookId);
  if (!bookExists) {
    return res.status(404).json({ error: "Book not found" });
  }

  books = books.filter(b => b.id !== bookId);
  res.status(204).send();
});

// Start the server
app.listen(port, () => {
  console.log(`Book API is running at http://localhost:${port}`);
});

//Run using this command 
//POST http://localhost:3000/books


//In this code some problems in database because Currently i don't know database , now i am learning stage in ReactJs...