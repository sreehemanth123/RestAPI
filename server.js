const express = require('express');
const app = express();
const PORT = 3000;

// Parse JSON
app.use(express.json());

// Sample in-memory data
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "1984", author: "George Orwell" }
];

// Helper function for next ID
function getNextId() {
  if (!books.length) return 1;
  return Math.max(...books.map(b => b.id)) + 1;
}

// GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// GET one book
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

// POST a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "Title and Author are required" });
  }
  const newBook = { id: getNextId(), title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});


app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "Book not found" });

  const { title, author } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;

  res.json(book);
});

app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ error: "Book not found" });

  const deleted = books.splice(index, 1)[0];
  res.json({ message: "Book deleted", book: deleted });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
