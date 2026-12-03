
const express = require('express');
const router = express.Router();

const {
  signup,
  login
} = require('../controllers/auth.controller');

// Register a new user
router.post('/signup', signup);

// Login an existing user
router.post('/login', login);

module.exports = router;
