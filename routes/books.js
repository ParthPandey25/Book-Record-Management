const express = require("express");
const {
  getAllBooks,
  getSingleBookById,
  getAllIssuedBooks,
  addNewBook,
  updateBookById,
  deleteBookById,
} = require("../controllers/book-controller");

const router = express.Router();

/**
 * Route: /books
 * Method: GET
 * Description: Get all books
 * Access: Public
 */
router.get("/", getAllBooks);

/**
 * Route: /books/issued/by-user
 * Method: GET
 * Description: Get all currently issued books
 * Access: Public
 */
router.get("/issued/by-user", getAllIssuedBooks);

/**
 * Route: /books/:id
 * Method: GET
 * Description: Get single book by ID
 * Access: Public
 */
router.get("/:id", getSingleBookById);

/**
 * Route: /books
 * Method: POST
 * Description: Add a new book record
 * Access: Public
 */
router.post("/", addNewBook);

/**
 * Route: /books/:id
 * Method: PUT
 * Description: Update book by ID
 * Access: Public
 */
router.put("/:id", updateBookById);

/**
 * Route: /books/:id
 * Method: DELETE
 * Description: Delete book by ID (only if not issued)
 * Access: Public
 */
router.delete("/:id", deleteBookById);

module.exports = router;
