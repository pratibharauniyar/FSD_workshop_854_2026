const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory database of books
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', year: 2008, status: 'Available' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', year: 1999, status: 'Issued' }
];
let nextId = 3;

// GET: Display all books
app.get('/api/books', (req, res) => {
  res.json(books);
});

// POST: Add a new book
app.post('/api/books', (req, res) => {
  const { title, author, year, status } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ error: 'Title, author, and year are required.' });
  }
  const newBook = {
    id: nextId++,
    title,
    author,
    year: Number(year),
    status: status || 'Available'
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT: Update book details
app.put('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const { title, author, year, status } = req.body;
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found.' });
  }

  book.title = title ?? book.title;
  book.author = author ?? book.author;
  book.year = year !== undefined ? Number(year) : book.year;
  book.status = status ?? book.status;

  res.json(book);
});

// DELETE: Delete a book
app.delete('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Book not found.' });
  }

  const deleted = books.splice(index, 1)[0];
  res.json({ message: 'Book deleted', book: deleted });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});