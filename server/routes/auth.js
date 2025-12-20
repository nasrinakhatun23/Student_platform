const express = require('express');
const router = express.Router();
const User = require('../models/User');

// 1. REGISTER (Sign Up)
router.post('/register', async (req, res) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
        return res.status(400).json({ message: "User already exists!" });
    }

    // Create new user
    const newUser = new User({
      username: req.body.username,
      email: req.body.email,
      password: req.body.password, // In a real app, we would encrypt this!
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. LOGIN
router.post('/login', async (req, res) => {
  try {
    // Find user by email
    const user = await User.findOne({ email: req.body.email });
    
    // If user doesn't exist
    if (!user) {
        return res.status(404).json({ message: "User not found!" });
    }

    // Check password (simple comparison)
    if (user.password !== req.body.password) {
        return res.status(400).json({ message: "Wrong password!" });
    }

    // Send back the user info (excluding password for safety)
    res.json({ _id: user._id, username: user.username, email: user.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;