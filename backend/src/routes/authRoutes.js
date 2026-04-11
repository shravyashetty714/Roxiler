const express = require('express');
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const { validateUser } = require('../middlewares/validate');

const router = express.Router();

router.post('/signup', validateUser, authController.signup);
router.post('/login', authController.login);
router.patch('/update-password', protect, validateUser, authController.updatePassword);
router.patch('/update-profile', protect, validateUser, authController.updateProfile);
router.get('/me', protect, authController.getMe);

module.exports = router;
