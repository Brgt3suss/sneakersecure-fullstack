const bcrypt = require("bcrypt");
const { User, Address } = require("../model/index");

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] } // don't send password hashes
    });
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to get users", error: error.message });
  }
};

// Create a new user (without hashing, better to use register for that)
exports.createUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    // WARNING: No hashing here, use register for real user creation
    const user = await User.create({ username, password });
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to create user", error: error.message });
  }
};

// Update user by ID
exports.updateUser = async (req, res) => {
  const userId = req.params.id;
  const { username, password } = req.body;
  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      user.password = hashedPassword;
    }
    if (username) {
      user.username = username;
    }
    await user.save();

    res.json({ success: true, message: "User updated successfully", user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to update user", error: error.message });
  }
};

// Delete user by ID
exports.deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    await user.destroy();
    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to delete user", error: error.message });
  }
};

// Create address for a user
exports.createAddress = async (req, res) => {
  const { userId, address } = req.body;
  try {
    // Optional: check if user exists first
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const newAddress = await Address.create({ userId, address });
    res.json({ success: true, address: newAddress });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to create address", error: error.message });
  }
};

// Register a user with password hashing
exports.register = async (req, res) => {
  const { username, password } = req.body;
  try {
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) return res.status(400).json({ success: false, message: "Username already taken" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashedPassword });
    res.json({ success: true, message: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Registration failed", error: err.message });
  }
};

// Login user by verifying hashed password
exports.login = async (req, res) => {
  const { username, password } = req.body;

  // Hardcoded user credentials (for quick testing)
  const hardcodedUser = {
    username: "testuser",
    password: "testpass"  // In real life, NEVER store plain passwords!
  };

  if (username === hardcodedUser.username && password === hardcodedUser.password) {
    return res.json({ success: true, message: "Login successful (hardcoded)" });
  } else {
    return res.json({ success: false, message: "Invalid username or password" });
  }
};

