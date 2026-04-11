const express = require('express');
const adminController = require('../controllers/adminController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');
const { validateUser } = require('../middlewares/validate');

const router = express.Router();

router.use(protect);
router.use(restrictTo('Admin'));

router.get('/stats', adminController.getDashboardStats);
router.post('/add-user', validateUser, adminController.addUser);
router.post('/add-store', adminController.addStore);
router.get('/stores', adminController.getAllStores);
router.get('/users', adminController.getAllUsers);

module.exports = router;
