const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().required().messages({
    'any.required': 'Name is required',
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required',
  }),
  age: Joi.number().min(12).max(100).optional(),
  gender: Joi.string().valid('Male', 'Female', 'Other').optional(),
  height: Joi.number().min(100).max(250).optional(), // in cm
  weight: Joi.number().min(30).max(300).optional(), // in kg
  goal: Joi.string().optional(),
  activityLevel: Joi.string()
    .valid(
      'Sedentary (little or no exercise)',
      'Lightly Active (exercise 1-3 days/week)',
      'Moderately Active (exercise 3-5 days/week)',
      'Very Active (exercise 6-7 days/week)',
      'Extra Active (hard exercise daily or physical job)'
    )
    .optional(),
  experienceLevel: Joi.string().valid('Beginner', 'Intermediate', 'Advanced').optional(),
  foodPreference: Joi.string().valid('Veg', 'Non-Veg', 'Vegan', 'Pescatarian').optional(),
  medicalConditions: Joi.array().items(Joi.string()).optional(),
  allergies: Joi.array().items(Joi.string()).optional(),
  equipmentAvailable: Joi.array().items(Joi.string()).optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email',
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password is required',
  }),
});

const profileUpdateSchema = Joi.object({
  name: Joi.string().optional(),
  email: Joi.string().email().optional(),
  password: Joi.string().min(6).optional().allow(''),
  age: Joi.number().min(12).max(100).optional(),
  gender: Joi.string().valid('Male', 'Female', 'Other').optional(),
  height: Joi.number().min(100).max(250).optional(),
  weight: Joi.number().min(30).max(300).optional(),
  goal: Joi.string().optional(),
  activityLevel: Joi.string()
    .valid(
      'Sedentary (little or no exercise)',
      'Lightly Active (exercise 1-3 days/week)',
      'Moderately Active (exercise 3-5 days/week)',
      'Very Active (exercise 6-7 days/week)',
      'Extra Active (hard exercise daily or physical job)'
    )
    .optional(),
  experienceLevel: Joi.string().valid('Beginner', 'Intermediate', 'Advanced').optional(),
  foodPreference: Joi.string().valid('Veg', 'Non-Veg', 'Vegan', 'Pescatarian').optional(),
  medicalConditions: Joi.array().items(Joi.string()).optional(),
  allergies: Joi.array().items(Joi.string()).optional(),
  equipmentAvailable: Joi.array().items(Joi.string()).optional(),
});

const workoutSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  goal: Joi.array().items(Joi.string()).required(),
  difficulty: Joi.string().valid('Beginner', 'Intermediate', 'Advanced').required(),
  muscleGroup: Joi.array().items(Joi.string()).required(),
  equipment: Joi.array().items(Joi.string()).optional(),
  duration: Joi.number().min(1).required(),
  caloriesBurned: Joi.number().min(0).required(),
  videoUrl: Joi.string().uri().allow('').optional(),
  image: Joi.string().allow('').optional(),
  steps: Joi.array().items(Joi.string()).optional(),
  tips: Joi.array().items(Joi.string()).optional(),
});

const foodSchema = Joi.object({
  name: Joi.string().required(),
  protein: Joi.number().min(0).required(),
  carbs: Joi.number().min(0).required(),
  fat: Joi.number().min(0).required(),
  calories: Joi.number().min(0).required(),
  mealType: Joi.string().valid('Breakfast', 'Lunch', 'Dinner', 'Snack').required(),
  vegNonVeg: Joi.string().valid('Veg', 'Non-Veg', 'Vegan').required(),
  image: Joi.string().allow('').optional(),
});

const aiPlanRequestSchema = Joi.object({
  age: Joi.number().min(12).max(100).required(),
  gender: Joi.string().valid('Male', 'Female', 'Other').required(),
  height: Joi.number().min(100).max(250).required(),
  weight: Joi.number().min(30).max(300).required(),
  bodyFat: Joi.number().min(3).max(60).optional().allow(null),
  goal: Joi.string().required(),
  activityLevel: Joi.string()
    .valid(
      'Sedentary (little or no exercise)',
      'Lightly Active (exercise 1-3 days/week)',
      'Moderately Active (exercise 3-5 days/week)',
      'Very Active (exercise 6-7 days/week)',
      'Extra Active (hard exercise daily or physical job)'
    )
    .required(),
  workoutDays: Joi.number().min(1).max(7).required(),
  workoutDuration: Joi.number().min(10).max(180).required(),
  gymHome: Joi.string().valid('Gym', 'Home').required(),
  equipment: Joi.array().items(Joi.string()).optional(),
  dietPreference: Joi.string().valid('Veg', 'Non-Veg', 'Vegan', 'Pescatarian').required(),
  allergies: Joi.array().items(Joi.string()).optional(),
  foodsToAvoid: Joi.array().items(Joi.string()).optional(),
  medicalConditions: Joi.array().items(Joi.string()).optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  profileUpdateSchema,
  workoutSchema,
  foodSchema,
  aiPlanRequestSchema,
};
