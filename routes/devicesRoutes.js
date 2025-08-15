const express = require('express');
const router = express.Router();
const deviceController = require('../controller/devicesController');
const authenticateToken = require('../middlewares/auth');

// Apply authentication to all device routes
router.use(authenticateToken);

// Device CRUD routes
router.post('/', deviceController.createDevice);
router.get('/user/:userId', deviceController.getDevicesByUserId);
router.get('/:id', deviceController.getDeviceById);
router.put('/:id', deviceController.updateDevice);
router.delete('/:id', deviceController.deleteDevice);

module.exports = router;