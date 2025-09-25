# 📚 Books REST API

A simple REST API to manage a list of books using **Node.js + Express**.

---

## 🚀 How to Run

1. Install dependencies:
   ```bash
   npm install
Start server:

bash
Copy code
npm start
Or run in dev mode (auto-restart):

bash
Copy code
npm run dev
Server runs at: http://localhost:3000

📌 API Endpoints
1. Get all books
bash
Copy code
GET /books
2. Get one book
bash
Copy code
GET /books/:id
3. Add new book
bash
Copy code
POST /books
Body (JSON):

json
Copy code
{
  "title": "Atomic Habits",
  "author": "James Clear"
}
4. Update book
bash
Copy code
PUT /books/:id
Body (JSON):

json
Copy code
{
  "title": "The Alchemist (Updated)"
}
5. Delete book
bash
Copy code
DELETE /books/:id
🛠 Tools
Node.js

Express

Postman (for testing)

yaml
Copy code

---

✅ After creating these files:
```bash
cd books-api
npm install
npm start
