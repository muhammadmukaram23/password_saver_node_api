const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');
const authenticateToken = require('../middlewares/auth'); // Import auth middleware

// Apply authentication to all credit card routes
router.use(authenticateToken);

// User CRUD routes
router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;