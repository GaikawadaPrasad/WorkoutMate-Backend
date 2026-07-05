const express = require('express');
const router = express.Router();
const {
  logProgress,
  getProgressLogs,
  getDashboardStats,
} = require('../controllers/progressController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/dashboard', getDashboardStats);
router.get('/', getProgressLogs);
router.post('/', logProgress);

module.exports = router;
