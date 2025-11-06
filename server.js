
const express = require('express');
const bodyParser = require('body-parser');
const db = require('./db');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// GET: /book - Display all books
app.get('/book', (req, res) => {
  const sql = 'SELECT * FROM books';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// GET: /book/:id - Display single book by id
app.get('/book/:id', (req, res) => {
  const sql = 'SELECT * FROM books WHERE id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results[0]);
  });
});

// POST: /book - Insert new book
app.post('/book', (req, res) => {
  const { names, author, published_date } = req.body;
  const sql = 'INSERT INTO books (names, author, published_date) VALUES (?, ?, ?)';
  db.query(sql, [names, author, published_date], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId, names, author, published_date });
  });
});

// PUT: /book/:id - Update book by id
app.put('/book/:id', (req, res) => {
  const { names, author, published_date } = req.body;
  const sql = 'UPDATE books SET names = ?, author = ?, published_date = ? WHERE id = ?';
  db.query(sql, [names, author, published_date, req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Book updated successfully' });
  });
});

// DELETE: /book/:id - Delete book by id
app.delete('/book/:id', (req, res) => {
  const sql = 'DELETE FROM books WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Book deleted successfully' });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});