const mongoose = require('mongoose');

const ProgressLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: () => new Date().setHours(0, 0, 0, 0), // Default to today midnight
    },
    weight: {
      type: Number, // in kg
    },
    waterIntake: {
      type: Number, // in ml
      default: 0,
    },
    caloriesConsumed: {
      type: Number, // in kcal
      default: 0,
    },
    caloriesBurned: {
      type: Number, // in kcal
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to ensure one log per user per day
ProgressLogSchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('ProgressLog', ProgressLogSchema);
