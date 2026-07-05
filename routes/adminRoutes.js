const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getUsers,
  deleteUser,
  createWorkout,
  updateWorkout,
  deleteWorkout,
  createFood,
  updateFood,
  deleteFood,
  createCategory,
  deleteCategory,
  getAIPlans,
} = require('../controllers/adminController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Secure all admin routes
router.use(protect, admin);

router.get('/stats', getAdminStats);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

router.post('/workouts', createWorkout);
router.put('/workouts/:id', updateWorkout);
router.delete('/workouts/:id', deleteWorkout);

router.post('/foods', createFood);
router.put('/foods/:id', updateFood);
router.delete('/foods/:id', deleteFood);

router.post('/categories', createCategory);
router.delete('/categories/:id', deleteCategory);

router.get('/plans', getAIPlans);

module.exports = router;
