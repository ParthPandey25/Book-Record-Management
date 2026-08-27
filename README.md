# 📚 Book Record Management System

A robust, production-ready REST API for managing books, library memberships, book issues, and automated subscription/fine calculations.

> **Author:** Parth Pandey  
> **Course:** DevTown Full Stack Web Development Training  
> **Reference Architecture:** Express.js + Mongoose (MongoDB) MVC Pattern

---

## 🌟 Architecture & Features

- 📖 **Complete Book CRUD**: Endpoints for adding, retrieving, updating, and deleting book records.
- 👥 **User Management**: Register users, update profiles, and manage subscription tiers (`Basic`, `Standard`, `Premium`).
- 🔄 **Issued Books Relationship & DTOs**: Relational mapping between users and books using Mongoose `populate` and Data Transfer Objects.
- 🛡️ **Business Rule Enforcement**: Prevents deleting books currently issued to users, and blocks deleting users who haven't returned books.
- 💰 **Automated Fine & Expiration Calculation**: Dynamic calculation of subscription validity and daily overdue fines based on tier.
- 📊 **Built-in API Documentation UI**: Interactive browser dashboard available at `http://localhost:8081`.

---

## 🛣️ API Endpoints

### 📚 Books Endpoints (`/books`)

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/books` | Get all books in the catalog | None |
| **GET** | `/books/issued/by-user` | Get all currently issued books with borrower info | None |
| **GET** | `/books/:id` | Get details of a single book by MongoDB ID | None |
| **POST** | `/books` | Add a new book to the catalog | `{"data": {"name":"Atomic Habits","author":"James Clear","genre":"Self-help","price":"₹499","publisher":"Penguin"}}` |
| **PUT** | `/books/:id` | Update an existing book's details | `{"data": {"price":"₹450"}}` |
| **DELETE** | `/books/:id` | Delete a book (blocked if issued) | None |

### 👥 Users & Subscriptions (`/users`)

| Method | Endpoint | Description | Payload Example |
| :--- | :--- | :--- | :--- |
| **GET** | `/users` | Get all registered users | None |
| **GET** | `/users/:id` | Get user profile by MongoDB ID | None |
| **GET** | `/users/subscription-details/:id` | Get subscription expiry, days left, and fine status | None |
| **POST** | `/users` | Register a new user | `{"data": {"name":"Parth","surname":"Pandey","email":"parth@example.com","subscriptionType":"Premium","subscriptionDate":"2024-01-01"}}` |
| **PUT** | `/users/:id` | Update user details | `{"data": {"surname":"Pandey"}}` |
| **DELETE** | `/users/:id` | Delete user (blocked if unreturned books exist) | None |

---

## ☁️ Free MongoDB Atlas Setup Guide (Step-by-Step)

If you don't have a local MongoDB installed, you can create a **100% free cloud MongoDB cluster** in under 3 minutes:

1. **Sign Up**: Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and register for a free account.
2. **Create a Free Cluster**:
   - Choose the **M0 Free** tier.
   - Pick the nearest cloud region (e.g. AWS / Mumbai `ap-south-1`).
   - Click **Create Cluster**.
3. **Set Up Security**:
   - **Database User**: Enter a username (e.g. `admin`) and password. Click **Create User**.
   - **Network Access**: Add IP Address `0.0.0.0/0` (Allow Access from Anywhere).
4. **Get Connection String**:
   - Click **Database** &rarr; **Connect** &rarr; **Drivers (Node.js)**.
   - Copy the connection string format:
     ```text
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bookRecordManagement?retryWrites=true&w=majority
     ```
5. **Update `.env`**:
   - Open `.env` in this project folder and replace `MONGO_URI` with your connection string (inserting your real password).

---

## 🚀 Running the Server Locally

1. Open your terminal in this directory:
   ```bash
   cd d:\Projects\Book-Record-Management
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:8081](http://localhost:8081) in your browser to view the interactive API Documentation dashboard!

---

## 📁 Project Structure

```text
Book-Record-Management/
├── controllers/
│   ├── book-controller.js    # Business logic for books
│   └── user-controller.js    # Business logic for users & fines
├── dtos/
│   └── book-dto.js           # IssuedBook data transfer object
├── models/
│   ├── book-model.js         # Mongoose schema for Books
│   ├── user-model.js         # Mongoose schema for Users
│   └── index.js              # Models export entry
├── routes/
│   ├── books.js              # Express router for /books
│   └── users.js              # Express router for /users
├── databaseConnection.js     # Mongoose connection with error handling
├── index.js                  # App bootstrap and documentation UI
├── package.json              # Project dependencies and scripts
├── .env.example              # Template for environment variables
└── README.md                 # Documentation
```

---

Made with ❤️ by **Parth Pandey**
