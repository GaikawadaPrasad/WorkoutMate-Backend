const ProgressLog = require('../models/ProgressLog');
const History = require('../models/History');
const AIPlan = require('../models/AIPlan');
const User = require('../models/User');

// Helper to calculate BMR and Daily Target Calories
const calculateTargets = (user) => {
  if (!user.weight || !user.height || !user.age || !user.gender) {
    return { bmi: 0, bmr: 0, tdee: 0, targetCalories: 2000, targetWater: 2500 };
  }

  const { weight, height, age, gender, activityLevel, goal } = user;

  // BMI
  const heightInM = height / 100;
  const bmi = parseFloat((weight / (heightInM * heightInM)).toFixed(1));

  // BMR (Mifflin-St Jeor Equation)
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === 'Male') {
    bmr += 5;
  } else if (gender === 'Female') {
    bmr -= 161;
  } else {
    bmr -= 78; // Neutral midpoint
  }

  // TDEE Activity multiplier
  let multiplier = 1.2; // Sedentary
  if (activityLevel && activityLevel.includes('Lightly')) multiplier = 1.375;
  else if (activityLevel && activityLevel.includes('Moderately')) multiplier = 1.55;
  else if (activityLevel && activityLevel.includes('Very')) multiplier = 1.725;
  else if (activityLevel && activityLevel.includes('Extra')) multiplier = 1.9;

  const tdee = Math.round(bmr * multiplier);

  // Target Calories based on goals
  let targetCalories = tdee;
  if (goal) {
    const goalLower = goal.toLowerCase();
    if (goalLower.includes('loss') || goalLower.includes('cut')) {
      targetCalories = tdee - 500; // Caloric deficit
    } else if (goalLower.includes('gain') || goalLower.includes('bulk')) {
      targetCalories = tdee + 300; // Caloric surplus
    }
  }

  // Minimum safe calories safeguard
  targetCalories = Math.max(targetCalories, 1200);

  // Target Water intake (ml) - base 2000ml + 500ml per active tier
  let targetWater = 2000;
  if (multiplier > 1.2) targetWater += 500;
  if (multiplier > 1.5) targetWater += 500;

  return { bmi, bmr: Math.round(bmr), tdee, targetCalories, targetWater };
};

// @desc    Log today's progress (weight, water intake increments, and calories)
// @route   POST /api/progress
// @access  Private
const logProgress = async (req, res, next) => {
  try {
    const { weight, waterIntake, caloriesConsumed, caloriesBurned } = req.body;
    const today = new Date().setHours(0, 0, 0, 0);

    const updateOps = {};
    if (weight !== undefined) updateOps.weight = weight;
    
    // Increment properties
    const incOps = {};
    if (waterIntake !== undefined) incOps.waterIntake = waterIntake;
    if (caloriesConsumed !== undefined) incOps.caloriesConsumed = caloriesConsumed;
    if (caloriesBurned !== undefined) incOps.caloriesBurned = caloriesBurned;

    const updateQuery = {};
    if (Object.keys(updateOps).length > 0) updateQuery.$set = updateOps;
    if (Object.keys(incOps).length > 0) updateQuery.$inc = incOps;

    const log = await ProgressLog.findOneAndUpdate(
      { user: req.user._id, date: today },
      updateQuery,
      { upsert: true, new: true }
    );

    // If weight was updated, update user's profile weight as well
    if (weight) {
      await User.findByIdAndUpdate(req.user._id, { weight });
    }

    res.json({
      success: true,
      data: log,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get progress logs for charts (last 30 entries)
// @route   GET /api/progress
// @access  Private
const getProgressLogs = async (req, res, next) => {
  try {
    const logs = await ProgressLog.find({ user: req.user._id })
      .sort({ date: 1 })
      .limit(30);

    res.json({
      success: true,
      data: logs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard metrics and daily stats
// @route   GET /api/progress/dashboard
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const user = req.user;
    const today = new Date().setHours(0, 0, 0, 0);

    // Find today's progress log
    let todayLog = await ProgressLog.findOne({ user: user._id, date: today });
    if (!todayLog) {
      // Create empty daily log on first load
      todayLog = await ProgressLog.create({
        user: user._id,
        date: today,
        weight: user.weight || 70,
        waterIntake: 0,
        caloriesConsumed: 0,
        caloriesBurned: 0,
      });
    }

    // Dynamic fitness calculators
    const targets = calculateTargets(user);

    // Today's completed workouts count & history
    const todayWorkouts = await History.find({
      user: user._id,
      date: { $gte: today },
    }).populate('workout');

    // Get active AI plan
    const activePlan = await AIPlan.findOne({ user: user._id }).sort({ createdAt: -1 });

    // Recent 5 workouts completed
    const recentHistory = await History.find({ user: user._id })
      .populate('workout')
      .sort({ date: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        todayLog,
        targets,
        todayWorkouts,
        activePlan,
        recentHistory,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  logProgress,
  getProgressLogs,
  getDashboardStats,
  calculateTargets,
};
