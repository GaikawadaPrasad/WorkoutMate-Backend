const express = require('express');
const router = express.Router();
const {
  getWorkouts,
  getWorkoutById,
  favoriteWorkout,
  unfavoriteWorkout,
  getFavoriteWorkouts,
  logWorkoutHistory,
  getWorkoutHistory,
} = require('../controllers/workoutController');
const { protect } = require('../middlewares/authMiddleware');

// Mount routes (protect all)
router.use(protect);

router.get('/', getWorkouts);
router.get('/favorites', getFavoriteWorkouts);
router.get('/history', getWorkoutHistory);
router.post('/history', logWorkoutHistory);
router.get('/:id', getWorkoutById);
router.post('/:id/favorite', favoriteWorkout);
router.delete('/:id/favorite', unfavoriteWorkout);

module.exports = router;
