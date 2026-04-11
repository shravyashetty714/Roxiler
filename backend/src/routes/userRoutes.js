const express = require('express');
const userController = require('../controllers/userController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.use(restrictTo('Normal'));

router.get('/stores', userController.getStores);
router.post('/rate', userController.submitRating);

module.exports = router;
