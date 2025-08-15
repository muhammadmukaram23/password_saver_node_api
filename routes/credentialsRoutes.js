const express = require('express');
const router = express.Router();
// Ensure this path matches your structure
const credentialController = require('../controller/credentialsController');
const authenticateToken = require('../middlewares/auth'); // Import auth middleware

// Apply authentication to all credit card routes
router.use(authenticateToken);

router.post('/', credentialController.createCredential);
router.get('/user/:userId', credentialController.getCredentialsByUserId);
router.get('/:id', credentialController.getCredentialById);
router.put('/:id', credentialController.updateCredential);
router.delete('/:id', credentialController.deleteCredential);

module.exports = router;