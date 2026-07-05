const express = require('express');
const router = express.Router();
const {
  generatePlan,
  getPlans,
  getPlanById,
  deletePlan,
} = require('../controllers/aiController');
const { protect } = require('../middlewares/authMiddleware');

router.use(protect);

router.post('/generate', generatePlan);
router.get('/plans', getPlans);
router.get('/plans/:id', getPlanById);
router.delete('/plans/:id', deletePlan);

module.exports = router;
