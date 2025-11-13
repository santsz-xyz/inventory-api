const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');
const auth = require('../middleware/auth');

// Semua endpoint items butuh login (auth middleware)
router.get('/', auth, itemController.getItems);
router.get('/low-stock', auth, itemController.getLowStock);
router.post('/', auth, itemController.createItem);
router.post('/stock-in', auth, itemController.addStockIn);
router.post('/stock-out', auth, itemController.addStockOut);

module.exports = router;
