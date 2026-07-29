const users = require('../models/userModel');

// Get all users - 200 OK
const getAllUsers = (req, res) => {
  res.status(200).json({
    success: true,
    data: users
  });
};

// Create new user - 201 Created
const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Please provide both name and email"
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser
  });
};

// Delete user - 200 OK / 404 Not Found
const deleteUser = (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  users.splice(userIndex, 1);

  res.status(200).json({
    success: true,
    message: `User with ID ${userId} deleted successfully`
  });
};

module.exports = {
  getAllUsers,
  createUser,
  deleteUser
};