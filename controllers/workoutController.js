const Workout = require('../models/Workout');
const Favorite = require('../models/Favorite');
const History = require('../models/History');

// @desc    Get all workouts (with search, filter, sort, pagination)
// @route   GET /api/workouts
// @access  Private
const getWorkouts = async (req, res, next) => {
  try {
    const { search, goal, difficulty, muscle, equipment, sortBy, order, page = 1, limit = 10 } = req.query;

    const query = {};

    // Search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Match goals (dynamic categories)
    if (goal) {
      query.goal = { $in: [goal] };
    }

    // Match difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Match muscle group
    if (muscle) {
      query.muscleGroup = { $in: [muscle] };
    }

    // Match equipment
    if (equipment) {
      query.equipment = { $in: [equipment] };
    }

    // Sorting
    let sortObj = {};
    if (sortBy) {
      const sortOrder = order === 'desc' ? -1 : 1;
      sortObj[sortBy] = sortOrder;
    } else {
      sortObj.createdAt = -1; // default sort by newest
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await Workout.countDocuments(query);
    const workouts = await Workout.find(query).sort(sortObj).skip(skip).limit(limitNum);

    // Get user's favorites to tag them
    const userFavorites = await Favorite.find({ user: req.user._id });
    const favoriteIds = userFavorites.map((f) => f.workout.toString());

    const processedWorkouts = workouts.map((w) => {
      const workoutObj = w.toObject();
      workoutObj.isFavorite = favoriteIds.includes(workoutObj._id.toString());
      return workoutObj;
    });

    res.json({
      success: true,
      count: processedWorkouts.length,
      total,
      pages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      data: processedWorkouts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get workout details
// @route   GET /api/workouts/:id
// @access  Private
const getWorkoutById = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      res.status(404);
      throw new Error('Workout not found');
    }

    // Check if favorited
    const isFavorited = await Favorite.exists({ user: req.user._id, workout: workout._id });

    // Generate dynamic sets, reps, rest time based on difficulty
    let sets = 3;
    let reps = '10-12';
    let rest = '90s';

    if (workout.difficulty === 'Intermediate') {
      sets = 4;
      reps = '8-10';
      rest = '60s';
    } else if (workout.difficulty === 'Advanced') {
      sets = 4;
      reps = '6-8';
      rest = '45-60s';
    }

    // Related workouts (match by goal or muscle group, exclude current)
    const related = await Workout.find({
      _id: { $ne: workout._id },
      $or: [
        { goal: { $in: workout.goal } },
        { muscleGroup: { $in: workout.muscleGroup } },
      ],
    }).limit(4);

    res.json({
      success: true,
      data: {
        ...workout.toObject(),
        isFavorite: !!isFavorited,
        sets,
        reps,
        rest,
      },
      related,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add workout to favorites
// @route   POST /api/workouts/:id/favorite
// @access  Private
const favoriteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout) {
      res.status(404);
      throw new Error('Workout not found');
    }

    const favExists = await Favorite.findOne({ user: req.user._id, workout: workout._id });
    if (favExists) {
      return res.json({ success: true, message: 'Already favorited' });
    }

    await Favorite.create({ user: req.user._id, workout: workout._id });

    res.json({ success: true, message: 'Added to favorites' });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove workout from favorites
// @route   DELETE /api/workouts/:id/favorite
// @access  Private
const unfavoriteWorkout = async (req, res, next) => {
  try {
    await Favorite.findOneAndDelete({ user: req.user._id, workout: req.params.id });
    res.json({ success: true, message: 'Removed from favorites' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user favorite workouts
// @route   GET /api/favorites
// @access  Private
const getFavoriteWorkouts = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate('workout');
    const workouts = favorites.filter((f) => f.workout).map((f) => {
      const workoutObj = f.workout.toObject();
      workoutObj.isFavorite = true;
      return workoutObj;
    });

    res.json({
      success: true,
      data: workouts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Log a completed workout to history
// @route   POST /api/history
// @access  Private
const logWorkoutHistory = async (req, res, next) => {
  try {
    const { workoutId, durationCompleted, caloriesBurned } = req.body;

    const workout = await Workout.findById(workoutId);
    if (!workout) {
      res.status(404);
      throw new Error('Workout not found');
    }

    const log = await History.create({
      user: req.user._id,
      workout: workoutId,
      durationCompleted: durationCompleted || workout.duration,
      caloriesBurned: caloriesBurned || workout.caloriesBurned,
      date: new Date(),
    });

    // Update Progress Log's calories burned
    const today = new Date().setHours(0, 0, 0, 0);
    const caloriesBurnedToAdd = caloriesBurned || workout.caloriesBurned;

    await require('../models/ProgressLog').findOneAndUpdate(
      { user: req.user._id, date: today },
      { $inc: { caloriesBurned: caloriesBurnedToAdd } },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user workout completion history
// @route   GET /api/history
// @access  Private
const getWorkoutHistory = async (req, res, next) => {
  try {
    const history = await History.find({ user: req.user._id })
      .populate('workout')
      .sort({ date: -1 });

    res.json({
      success: true,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWorkouts,
  getWorkoutById,
  favoriteWorkout,
  unfavoriteWorkout,
  getFavoriteWorkouts,
  logWorkoutHistory,
  getWorkoutHistory,
};
