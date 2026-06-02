const express = require("express");
const router = express.Router();
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// POST   /books      — Create a new book
router.post("/", createBook);

// GET    /books      — Get all books (supports ?search=, ?page=, ?limit=, ?sortBy=, ?order=)
router.get("/", getAllBooks);

// GET    /books/:id  — Get a single book
router.get("/:id", getBookById);

// PUT    /books/:id  — Update a book
router.put("/:id", updateBook);

// DELETE /books/:id  — Delete a book
router.delete("/:id", deleteBook);

module.exports = router;
