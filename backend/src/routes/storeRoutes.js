const express = require('express');
const storeController = require('../controllers/storeController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(restrictTo('Owner'));

router.get('/dashboard', storeController.getStoreStats);

module.exports = router;
