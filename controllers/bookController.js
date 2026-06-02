const Book = require("../models/Book");

// POST /books — Create a new book
const createBook = async (req, res) => {
  try {
    const { title, author, price, isbn, publishedDate } = req.body;

    // Basic validation
    if (!title || !author || price === undefined || !isbn || !publishedDate) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: title, author, price, isbn, publishedDate",
      });
    }

    const book = await Book.create({ title, author, price, isbn, publishedDate });

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });
  } catch (error) {
    // Handle duplicate ISBN
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A book with this ISBN already exists",
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /books — Fetch all books
const getAllBooks = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = "",
      sortBy = "createdAt",
      order = "desc",
    } = req.query;

    const query = search
      ? {
          $or: [
            { title: { $regex: search, $options: "i" } },
            { author: { $regex: search, $options: "i" } },
            { isbn: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const sortOrder = order === "asc" ? 1 : -1;

    const [books, total] = await Promise.all([
      Book.find(query)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit)),
      Book.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / parseInt(limit)),
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /books/:id — Fetch a single book by ID
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    // Invalid ObjectId format
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid book ID format" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /books/:id — Update a book
const updateBook = async (req, res) => {
  try {
    const { title, author, price, isbn, publishedDate } = req.body;

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, price, isbn, publishedDate },
      {
        new: true,           // Return updated document
        runValidators: true, // Run schema validators on update
        omitUndefined: true, // Ignore undefined fields (partial updates work)
      }
    );

    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      data: book,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid book ID format" });
    }
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "A book with this ISBN already exists" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /books/:id — Delete a book
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
      data: book,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid book ID format" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createBook, getAllBooks, getBookById, updateBook, deleteBook };
