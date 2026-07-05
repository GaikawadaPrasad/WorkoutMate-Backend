const express = require('express');
const router = express.Router();
const { getFoods, logFoodConsumption } = require('../controllers/dietController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/', getFoods);
router.post('/log', logFoodConsumption);

module.exports = router;
