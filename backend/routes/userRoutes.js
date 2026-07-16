const express = require("express");
const {
  createUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
  loginUser,
} = require("../controllers/UserController");
const { requireAuth } = require("../middleware/requireAuth");
// const { protect } = require("../middleware/requireAuth");
const route = express.Router();

/**
 * Path: /api/users
 * Method: POST
 * Description:create a new user
 */
route.post("/", requireAuth(["admin"]), createUser);

/**
 * Path: /api/users
 * Method: GET
 * Description: Get all users
 */
route.get("/", requireAuth([]), getAllUsers);

// login user
route.post("/login", loginUser);

// get user details by id
route.get("/:id", getUser);

// update user details by id
route.post("/:id", updateUser);

// delete user details by id
route.delete("/:id", deleteUser);

module.exports = route;
