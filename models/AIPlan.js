const mongoose = require('mongoose');

const AIPlanSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    inputCriteria: {
      age: Number,
      gender: String,
      height: Number,
      weight: Number,
      bodyFat: Number,
      goal: String,
      activityLevel: String,
      workoutDays: Number,
      workoutDuration: Number,
      gymHome: String,
      equipment: [String],
      dietPreference: String,
      allergies: [String],
      foodsToAvoid: [String],
      medicalConditions: [String],
    },
    workoutPlan: {
      type: mongoose.Schema.Types.Mixed, // Stores the structured JSON from Gemini API
      required: true,
    },
    dietPlan: {
      type: mongoose.Schema.Types.Mixed, // Stores the structured JSON from Gemini API
      required: true,
    },
    dailyCalories: {
      type: Number,
      required: true,
    },
    protein: {
      type: Number,
      required: true,
    },
    carbs: {
      type: Number,
      required: true,
    },
    fat: {
      type: Number,
      required: true,
    },
    tips: {
      type: [String],
      default: [],
    },
    progressAdvice: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('AIPlan', AIPlanSchema);
