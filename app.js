const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bookRoutes = require("./routes/bookRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/books", bookRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "📚 Bookstore API is running!",
    version: "1.0.0",
    endpoints: {
      "GET    /books":        "Fetch all books",
      "POST   /books":        "Add a new book",
      "GET    /books/:id":    "Fetch a single book by ID",
      "PUT    /books/:id":    "Update a book by ID",
      "DELETE /books/:id":    "Delete a book by ID",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error.", error: err.message });
});

// Connect to MongoDB, then start server
const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });
