const express = require('express');
const router = express.Router();
const emailAccountController = require('../controller/emailaccountController');
const authenticateToken = require('../middlewares/auth'); // Import auth middleware

// Apply authentication to all credit card routes
router.use(authenticateToken);

// Email Account CRUD routes
router.post('/', emailAccountController.createEmailAccount);
router.get('/user/:userId', emailAccountController.getEmailAccountsByUserId);
router.get('/:id', emailAccountController.getEmailAccountById);
router.put('/:id', emailAccountController.updateEmailAccount);
router.delete('/:id', emailAccountController.deleteEmailAccount);

module.exports = router;