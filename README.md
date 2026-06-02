# 📚 Bookstore API

A RESTful API built with **Node.js**, **Express.js**, and **MongoDB** that lets users perform full CRUD operations on a bookstore database.

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework & routing |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM (schema & queries) |
| dotenv | Environment variable management |
| nodemon | Auto-restart during development |

---

## 🚀 How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local) **or** a free [MongoDB Atlas](https://www.mongodb.com/atlas) account

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/bookstore-api.git
cd bookstore-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Open `.env` and set your MongoDB connection string:
```
MONGO_URI=mongodb://localhost:27017/bookstore
PORT=3000
```
> For MongoDB Atlas, use the connection string from your cluster dashboard.

### 4. Start the server
```bash
# Development mode (auto-restarts on file changes)
npm run dev

# Production mode
npm start
```

The API will be live at `http://localhost:3000`

---

## 📋 API Endpoints

### Base URL
```
http://localhost:3000
```

---

### ➕ Create a Book
**`POST /books`**

**Request Body (JSON):**
```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 20,
  "isbn": "9780735211292",
  "publishedDate": "2018-10-16"
}
```

**Response `201 Created`:**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "title": "Atomic Habits",
    "author": "James Clear",
    "price": 20,
    "isbn": "9780735211292",
    "publishedDate": "2018-10-16T00:00:00.000Z",
    "createdAt": "2026-06-01T10:00:00.000Z",
    "updatedAt": "2026-06-01T10:00:00.000Z"
  }
}
```

---

### 📚 Get All Books
**`GET /books`**

Supports optional query parameters:
| Parameter | Default | Description |
|---|---|---|
| `page` | `1` | Page number |
| `limit` | `10` | Books per page |
| `search` | `""` | Search by title, author, or ISBN |
| `sortBy` | `createdAt` | Sort field |
| `order` | `desc` | `asc` or `desc` |

**Examples:**
```
GET /books
GET /books?search=habits
GET /books?page=2&limit=5
GET /books?sortBy=price&order=asc
```

**Response `200 OK`:**
```json
{
  "success": true,
  "total": 25,
  "page": 1,
  "totalPages": 3,
  "count": 10,
  "data": [ ... ]
}
```

---

### 🔍 Get a Single Book
**`GET /books/:id`**

**Example:** `GET /books/665f1a2b3c4d5e6f7a8b9c0d`

**Response `200 OK`:**
```json
{
  "success": true,
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "title": "Atomic Habits",
    "author": "James Clear",
    "price": 20,
    "isbn": "9780735211292",
    "publishedDate": "2018-10-16T00:00:00.000Z"
  }
}
```

---

### ✏️ Update a Book
**`PUT /books/:id`**

Send only the fields you want to update.

**Request Body (JSON):**
```json
{
  "price": 18
}
```

**Response `200 OK`:**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "title": "Atomic Habits",
    "price": 18,
    ...
  }
}
```

---

### 🗑️ Delete a Book
**`DELETE /books/:id`**

**Example:** `DELETE /books/665f1a2b3c4d5e6f7a8b9c0d`

**Response `200 OK`:**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": { ... }
}
```

---

## ❌ Error Responses

| Status | Meaning |
|---|---|
| `400` | Bad request / invalid ID format |
| `404` | Book not found |
| `409` | Duplicate ISBN |
| `500` | Internal server error |

---

## 📁 Project Structure

```
bookstore-api/
├── app.js                  # Entry point — Express app + DB connection
├── package.json
├── .env                    # Your environment variables (not committed)
├── .env.example            # Template for environment variables
├── .gitignore
├── routes/
│   └── bookRoutes.js       # Route definitions
├── controllers/
│   └── bookController.js   # Business logic for each endpoint
└── models/
    └── Book.js             # Mongoose schema & model
```

---

## 🧪 Testing with Postman

1. Open Postman and create a new collection called **Bookstore API**
2. Add requests for each endpoint listed above
3. Set the base URL to `http://localhost:3000`
4. For POST and PUT requests, go to **Body → raw → JSON** and paste the sample payloads

---

## 🌐 Deployment (Optional)

### Deploy to Render
1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set **Build Command**: `npm install`
5. Set **Start Command**: `npm start`
6. Add your `MONGO_URI` under Environment Variables

---

## ✨ Bonus Features Implemented

- ✅ **Pagination** — `?page=1&limit=10`
- ✅ **Search filter** — `?search=atomic` (searches title, author, ISBN)
- ✅ **Sort support** — `?sortBy=price&order=asc`
- ✅ **Duplicate ISBN detection** — returns clear `409` error
- ✅ **Timestamps** — `createdAt` and `updatedAt` on every book
- ✅ **Global error handling** — consistent JSON error responses
