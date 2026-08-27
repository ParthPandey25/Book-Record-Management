const express = require("express");
const dotenv = require("dotenv");
const DbConnection = require("./databaseConnection");

// Import routers
const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;

// Establish database connection
DbConnection();

// Middlewares
app.use(express.json());

// API Routes
app.use("/users", usersRouter);
app.use("/books", booksRouter);

// Home route: Interactive API Dashboard & Documentation UI
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Book Record Management System — API Documentation</title>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
      <style>
        :root {
          --primary: #4F46E5;
          --primary-dark: #4338CA;
          --bg: #0F172A;
          --card: #1E293B;
          --card-border: #334155;
          --text: #F8FAFC;
          --text-muted: #94A3B8;
          --get: #10B981;
          --post: #3B82F6;
          --put: #F59E0B;
          --delete: #EF4444;
        }
        * { margin:0; padding:0; box-sizing:border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        body { background: var(--bg); color: var(--text); padding: 40px 20px; line-height: 1.6; }
        .container { max-width: 900px; margin: 0 auto; }
        .header { text-align: center; margin-bottom: 40px; }
        .header h1 { font-size: 2.2rem; margin-bottom: 8px; color: #fff; }
        .header p { color: var(--text-muted); font-size: 1.1rem; }
        .badge-author { display: inline-block; background: rgba(79, 70, 229, 0.2); color: #818CF8; border: 1px solid rgba(79, 70, 229, 0.4); padding: 4px 12px; border-radius: 999px; font-size: 0.85rem; margin-top: 10px; }
        .section { background: var(--card); border: 1px solid var(--card-border); border-radius: 16px; padding: 24px; margin-bottom: 24px; }
        .section-title { font-size: 1.3rem; margin-bottom: 16px; display: flex; align-items: center; gap: 10px; color: #fff; }
        .endpoint-grid { display: flex; flex-direction: column; gap: 12px; }
        .endpoint-card { background: rgba(15, 23, 42, 0.6); border: 1px solid var(--card-border); border-radius: 10px; padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; }
        .endpoint-left { display: flex; align-items: center; gap: 12px; }
        .method { font-weight: 700; font-size: 0.8rem; padding: 4px 10px; border-radius: 6px; text-transform: uppercase; }
        .method.get { background: rgba(16, 185, 129, 0.2); color: var(--get); border: 1px solid rgba(16, 185, 129, 0.4); }
        .method.post { background: rgba(59, 130, 246, 0.2); color: var(--post); border: 1px solid rgba(59, 130, 246, 0.4); }
        .method.put { background: rgba(245, 158, 11, 0.2); color: var(--put); border: 1px solid rgba(245, 158, 11, 0.4); }
        .method.delete { background: rgba(239, 68, 68, 0.2); color: var(--delete); border: 1px solid rgba(239, 68, 68, 0.4); }
        .path { font-family: monospace; font-size: 1rem; color: #E2E8F0; }
        .desc { font-size: 0.88rem; color: var(--text-muted); }
        .btn-try { background: var(--primary); color: #fff; text-decoration: none; padding: 6px 14px; border-radius: 6px; font-size: 0.85rem; font-weight: 600; transition: background 0.2s; }
        .btn-try:hover { background: var(--primary-dark); }
        .footer { text-align: center; color: var(--text-muted); font-size: 0.9rem; margin-top: 40px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1><i class="fa-solid fa-book-bookmark" style="color: #818CF8;"></i> Book Record Management System</h1>
          <p>Full CRUD Backend REST API built with Node.js, Express.js, and MongoDB</p>
          <div class="badge-author"><i class="fa-solid fa-user-gear"></i> Author: Parth Pandey (DevTown FSWDT)</div>
        </div>

        <div class="section">
          <div class="section-title"><i class="fa-solid fa-book" style="color: #60A5FA;"></i> Books Endpoints</div>
          <div class="endpoint-grid">
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method get">GET</span>
                <span class="path">/books</span>
              </div>
              <span class="desc">Get list of all books</span>
              <a href="/books" target="_blank" class="btn-try">Execute <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method get">GET</span>
                <span class="path">/books/issued/by-user</span>
              </div>
              <span class="desc">Get all currently issued books</span>
              <a href="/books/issued/by-user" target="_blank" class="btn-try">Execute <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method get">GET</span>
                <span class="path">/books/:id</span>
              </div>
              <span class="desc">Get single book record by ID</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method post">POST</span>
                <span class="path">/books</span>
              </div>
              <span class="desc">Add new book record (req.body.data)</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method put">PUT</span>
                <span class="path">/books/:id</span>
              </div>
              <span class="desc">Update existing book record</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method delete">DELETE</span>
                <span class="path">/books/:id</span>
              </div>
              <span class="desc">Delete book (blocks if issued)</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title"><i class="fa-solid fa-users" style="color: #34D399;"></i> Users & Subscriptions Endpoints</div>
          <div class="endpoint-grid">
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method get">GET</span>
                <span class="path">/users</span>
              </div>
              <span class="desc">Get list of all users</span>
              <a href="/users" target="_blank" class="btn-try">Execute <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method get">GET</span>
                <span class="path">/users/:id</span>
              </div>
              <span class="desc">Get single user by ID</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method get">GET</span>
                <span class="path">/users/subscription-details/:id</span>
              </div>
              <span class="desc">Check validity, expiry, and fines</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method post">POST</span>
                <span class="path">/users</span>
              </div>
              <span class="desc">Register new user (req.body.data)</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method put">PUT</span>
                <span class="path">/users/:id</span>
              </div>
              <span class="desc">Update user details</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
            <div class="endpoint-card">
              <div class="endpoint-left">
                <span class="method delete">DELETE</span>
                <span class="path">/users/:id</span>
              </div>
              <span class="desc">Delete user (checks if issued books remain)</span>
              <span class="method" style="background:rgba(255,255,255,0.05)">JSON</span>
            </div>
          </div>
        </div>

        <div class="footer">
          Book Record Management System &bull; Built with Express & MongoDB &bull; Made with &hearts; by Parth Pandey
        </div>
      </div>
    </body>
    </html>
  `);
});

// 404 Route
app.all("*", (req, res) => {
  res.status(404).json({
    success: false,
    message: "Requested endpoint does not exist on this server",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 [Server] Running at http://localhost:${PORT}`);
});
