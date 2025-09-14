const express = require('express');
const { registerUser, loginUser, getUserProfile, updateUser } = require('../controllers/userController');
const router = express.Router();

router.post('/register', registerUser);   // ✅ must be a function
router.post('/login', loginUser);        // ✅ must be a function
router.get('/:id', getUserProfile);      // ✅ must be a function
router.put('/:id', updateUser);          // ✅ must be a function

module.exports = router;
