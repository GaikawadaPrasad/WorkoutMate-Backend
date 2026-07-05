const mongoose = require('mongoose');

const WorkoutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a workout title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    goal: {
      type: [String], // Array of goals e.g. ['Fat Loss', 'Gym Workout']
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    muscleGroup: {
      type: [String], // Array of muscles e.g. ['Chest', 'Triceps']
      required: true,
    },
    equipment: {
      type: [String], // Array of equipment e.g. ['Dumbbells', 'Barbell']
      default: [],
    },
    duration: {
      type: Number, // in minutes
      required: true,
    },
    caloriesBurned: {
      type: Number, // estimated calories burned
      required: true,
    },
    videoUrl: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: '',
    },
    steps: {
      type: [String],
      default: [],
    },
    tips: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Workout', WorkoutSchema);
