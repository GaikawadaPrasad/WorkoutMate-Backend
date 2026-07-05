const Food = require('../models/Food');
const ProgressLog = require('../models/ProgressLog');

// @desc    Get all food items (with search, filtering, and paging)
// @route   GET /api/foods
// @access  Private
const getFoods = async (req, res, next) => {
  try {
    const { search, mealType, vegNonVeg, page = 1, limit = 20 } = req.query;

    const query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (mealType) {
      query.mealType = mealType;
    }

    if (vegNonVeg) {
      query.vegNonVeg = vegNonVeg;
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const total = await Food.countDocuments(query);
    const foods = await Food.find(query).skip(skip).limit(limitNum);

    res.json({
      success: true,
      count: foods.length,
      total,
      pages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      data: foods,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Log food consumption to daily progress log
// @route   POST /api/foods/log
// @access  Private
const logFoodConsumption = async (req, res, next) => {
  try {
    const { foodId, quantity = 100 } = req.body; // quantity in grams, defaults to 100g

    const food = await Food.findById(foodId);
    if (!food) {
      res.status(404);
      throw new Error('Food not found');
    }

    // Calculate macros consumed based on weight (standard macros are listed per 100g)
    const factor = quantity / 100;
    const addedCalories = Math.round(food.calories * factor);

    const today = new Date().setHours(0, 0, 0, 0);

    // Find today's progress log or create it
    const log = await ProgressLog.findOneAndUpdate(
      { user: req.user._id, date: today },
      { $inc: { caloriesConsumed: addedCalories } },
      { upsert: true, new: true }
    );

    res.json({
      success: true,
      message: `Successfully logged ${quantity}g of ${food.name}`,
      caloriesAdded: addedCalories,
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFoods,
  logFoodConsumption,
};
