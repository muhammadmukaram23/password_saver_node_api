const express = require('express');
const router = express.Router();
const creditCardController = require('../controller/craditcardController');
const authenticateToken = require('../middlewares/auth'); // Import auth middleware

// Apply authentication to all credit card routes
router.use(authenticateToken);

// Credit Card CRUD routes
router.post('/', creditCardController.createCreditCard);
router.get('/user/:userId', creditCardController.getCreditCardsByUserId);
router.get('/:id', creditCardController.getCreditCardById);
router.put('/:id', creditCardController.updateCreditCard);
router.delete('/:id', creditCardController.deleteCreditCard);

module.exports = router;