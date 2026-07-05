const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a food name'],
      trim: true,
    },
    protein: {
      type: Number, // grams
      required: true,
    },
    carbs: {
      type: Number, // grams
      required: true,
    },
    fat: {
      type: Number, // grams
      required: true,
    },
    calories: {
      type: Number, // kcal
      required: true,
    },
    mealType: {
      type: String,
      required: true,
      enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
    },
    vegNonVeg: {
      type: String,
      required: true,
      enum: ['Veg', 'Non-Veg', 'Vegan'],
    },
    image: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Food', FoodSchema);
