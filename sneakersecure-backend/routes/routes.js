const express = require("express");
const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  createAddress,
  register,
  login,
} = require("../controller/userController");

const router = express.Router();

// User CRUD routes
router.get("/users", getAllUsers);
router.post("/users", createUser);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

// Address route
router.post("/address", createAddress);

// Auth routes
router.post("/register", register);
router.post("/login", login);

module.exports = router;
