const express = require("express");
const {
  getAllUsers,
  getSingleUserById,
  createNewUser,
  updateUserById,
  deleteUser,
  getSubscriptionDetailsById,
} = require("../controllers/user-controller");

const router = express.Router();

/**
 * Route: /users
 * Method: GET
 * Description: Get all registered users
 * Access: Public
 */
router.get("/", getAllUsers);

/**
 * Route: /users/:id
 * Method: GET
 * Description: Get a single user by ID
 * Access: Public
 */
router.get("/:id", getSingleUserById);

/**
 * Route: /users/subscription-details/:id
 * Method: GET
 * Description: Get user subscription expiration details and fine calculations
 * Access: Public
 */
router.get("/subscription-details/:id", getSubscriptionDetailsById);

/**
 * Route: /users
 * Method: POST
 * Description: Create and register a new user
 * Access: Public
 */
router.post("/", createNewUser);

/**
 * Route: /users/:id
 * Method: PUT
 * Description: Update user details by ID
 * Access: Public
 */
router.put("/:id", updateUserById);

/**
 * Route: /users/:id
 * Method: DELETE
 * Description: Delete user by ID (checks for issued book block)
 * Access: Public
 */
router.delete("/:id", deleteUser);

module.exports = router;
