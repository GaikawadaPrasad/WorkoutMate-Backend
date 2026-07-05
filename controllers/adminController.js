const User = require('../models/User');
const Workout = require('../models/Workout');
const Food = require('../models/Food');
const AIPlan = require('../models/AIPlan');
const Category = require('../models/Category');
const { workoutSchema, foodSchema } = require('../validations/schemas');

// @desc    Get dashboard statistics for admin
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res, next) => {
  try {
    const userCount = await User.countDocuments({});
    const workoutCount = await Workout.countDocuments({});
    const foodCount = await Food.countDocuments({});
    const planCount = await AIPlan.countDocuments({});

    const recentUsers = await User.find({}).sort({ createdAt: -1 }).limit(5);
    const recentPlans = await AIPlan.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        counts: {
          users: userCount,
          workouts: workoutCount,
          foods: foodCount,
          plans: planCount,
        },
        recentUsers,
        recentPlans,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (for management)
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    if (user.role === 'admin' && (await User.countDocuments({ role: 'admin' })) <= 1) {
      res.status(400);
      throw new Error('Cannot delete the last admin user');
    }

    await user.deleteOne();
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new workout
// @route   POST /api/admin/workouts
// @access  Private/Admin
const createWorkout = async (req, res, next) => {
  try {
    const { error } = workoutSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const workout = await Workout.create(req.body);
    res.status(201).json({ success: true, data: workout });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a workout
// @route   PUT /api/admin/workouts/:id
// @access  Private/Admin
const updateWorkout = async (req, res, next) => {
  try {
    const { error } = workoutSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const workout = await Workout.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!workout) {
      res.status(404);
      throw new Error('Workout not found');
    }

    res.json({ success: true, data: workout });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a workout
// @route   DELETE /api/admin/workouts/:id
// @access  Private/Admin
const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (!workout) {
      res.status(404);
      throw new Error('Workout not found');
    }

    await workout.deleteOne();
    res.json({ success: true, message: 'Workout deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new food item
// @route   POST /api/admin/foods
// @access  Private/Admin
const createFood = async (req, res, next) => {
  try {
    const { error } = foodSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const food = await Food.create(req.body);
    res.status(201).json({ success: true, data: food });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a food item
// @route   PUT /api/admin/foods/:id
// @access  Private/Admin
const updateFood = async (req, res, next) => {
  try {
    const { error } = foodSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!food) {
      res.status(404);
      throw new Error('Food not found');
    }

    res.json({ success: true, data: food });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a food item
// @route   DELETE /api/admin/foods/:id
// @access  Private/Admin
const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      res.status(404);
      throw new Error('Food not found');
    }

    await food.deleteOne();
    res.json({ success: true, message: 'Food item deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a category
// @route   POST /api/admin/categories
// @access  Private/Admin
const createCategory = async (req, res, next) => {
  try {
    const { name, type, description } = req.body;
    if (!name || !type) {
      res.status(400);
      throw new Error('Name and type are required');
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const category = await Category.create({ name, slug, type, description });
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a category
// @route   DELETE /api/admin/categories/:id
// @access  Private/Admin
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      res.status(404);
      throw new Error('Category not found');
    }

    await category.deleteOne();
    res.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all AI generated plans (admin dashboard view)
// @route   GET /api/admin/plans
// @access  Private/Admin
const getAIPlans = async (req, res, next) => {
  try {
    const plans = await AIPlan.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: plans,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};
