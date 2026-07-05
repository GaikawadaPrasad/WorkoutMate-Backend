const { GoogleGenerativeAI } = require('@google/generative-ai');
const AIPlan = require('../models/AIPlan');
const { aiPlanRequestSchema } = require('../validations/schemas');

// Initialize Gemini API (if key is set)
let genAI = null;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

// Helper to generate premium mock data if API key is not provided
const generateMockPlan = (criteria) => {
  const { goal, gender, weight, height, gymHome, dietPreference } = criteria;
  const isGym = gymHome === 'Gym';

  const calories = goal.toLowerCase().includes('loss') || goal.toLowerCase().includes('cut') ? 1800 : 2500;
  const protein = Math.round(weight * 2); // 2g per kg
  const fat = Math.round(weight * 0.8);
  const carbs = Math.round((calories - (protein * 4 + fat * 9)) / 4);

  return {
    workoutPlan: {
      warmUp: '5-10 minutes of dynamic stretching (arm circles, leg swings, hip hinges) and light jogging.',
      coolDown: '5-10 minutes of static stretching focusing on target muscle groups and slow deep breathing.',
      weeklySchedule: [
        {
          day: 'Monday',
          workoutType: 'Push Day (Chest, Shoulders & Triceps)',
          exercises: [
            { name: isGym ? 'Barbell Bench Press' : 'Push-ups', sets: 4, reps: '8-12', rest: '90s' },
            { name: isGym ? 'Dumbbell Shoulder Press' : 'Pike Pushups', sets: 3, reps: '10-12', rest: '60s' },
            { name: isGym ? 'Incline Dumbbell Flyes' : 'Declined Pushups', sets: 3, reps: '12-15', rest: '60s' },
            { name: isGym ? 'Cable Tricep Pushdowns' : 'Bench Dips', sets: 3, reps: '12-15', rest: '60s' },
          ],
        },
        {
          day: 'Wednesday',
          workoutType: 'Pull Day (Back & Biceps)',
          exercises: [
            { name: isGym ? 'Lat Pulldowns' : 'Pull-ups / Doorway Rows', sets: 4, reps: '8-12', rest: '90s' },
            { name: isGym ? 'One-Arm Dumbbell Rows' : 'Inverted Rows', sets: 3, reps: '10-12', rest: '60s' },
            { name: isGym ? 'Barbell Bicep Curls' : 'Resistance Band Curls', sets: 3, reps: '12-15', rest: '60s' },
            { name: 'Face Pulls / Rear Delt Raises', sets: 3, reps: '15', rest: '60s' },
          ],
        },
        {
          day: 'Friday',
          workoutType: 'Legs & Core Day',
          exercises: [
            { name: isGym ? 'Barbell Squats' : 'Bodyweight Squats', sets: 4, reps: '10-12', rest: '90s' },
            { name: isGym ? 'Romanian Deadlifts' : 'Single-Leg Glute Bridges', sets: 3, reps: '10-12', rest: '90s' },
            { name: isGym ? 'Leg Press' : 'Walking Lunges', sets: 3, reps: '15 per leg', rest: '60s' },
            { name: 'Planks', sets: 3, reps: '60s hold', rest: '45s' },
          ],
        },
      ],
    },
    dietPlan: {
      dailyMeals: {
        breakfast: {
          meals: dietPreference === 'Veg' || dietPreference === 'Vegan'
            ? ['Oatmeal with almond milk, chia seeds, and sliced banana', 'Scrambled tofu with spinach']
            : ['3 scrambled eggs with spinach and whole wheat toast', '1 cup Greek yogurt with honey'],
          protein: Math.round(protein * 0.25),
          carbs: Math.round(carbs * 0.25),
          fat: Math.round(fat * 0.25),
          calories: Math.round(calories * 0.25),
        },
        lunch: {
          meals: dietPreference === 'Veg' || dietPreference === 'Vegan'
            ? ['Brown rice with mixed beans, bell peppers, and avocado', 'Sautéed broccoli']
            : ['Grilled chicken breast with brown rice, broccoli, and olive oil dressing'],
          protein: Math.round(protein * 0.35),
          carbs: Math.round(carbs * 0.35),
          fat: Math.round(fat * 0.35),
          calories: Math.round(calories * 0.35),
        },
        dinner: {
          meals: dietPreference === 'Veg' || dietPreference === 'Vegan'
            ? ['Tofu stir-fry with quinoa, snow peas, and carrots in sesame oil']
            : ['Baked salmon fillet with sweet potato mash and asparagus spears'],
          protein: Math.round(protein * 0.3),
          carbs: Math.round(carbs * 0.3),
          fat: Math.round(fat * 0.3),
          calories: Math.round(calories * 0.3),
        },
        snacks: {
          meals: dietPreference === 'Vegan'
            ? ['Mixed nuts and dynamic pumpkin seeds', 'Apple slices with peanut butter']
            : ['Whey protein shake with milk/water', 'A handful of almonds'],
          protein: Math.round(protein * 0.1),
          carbs: Math.round(carbs * 0.1),
          fat: Math.round(fat * 0.1),
          calories: Math.round(calories * 0.1),
        },
      },
      waterIntake: 3000,
      supplementSuggestions: dietPreference === 'Veg' || dietPreference === 'Vegan'
        ? ['Vitamin B12', 'Omega-3 (Algae based)', 'Creatine Monohydrate']
        : ['Whey Protein', 'Omega-3 Fish Oil', 'Creatine Monohydrate'],
    },
    dailyCalories: calories,
    protein,
    carbs,
    fat,
    tips: [
      'Prioritize 7-9 hours of deep sleep to optimize muscle repair and fat burning.',
      'Always focus on slow, controlled eccentric movements during lifting.',
      'Stay consistent! The best workout plan is the one you can stick to.',
    ],
    progressAdvice: 'Keep track of your weights lifted week-to-week. Aim to increase weight or reps gradually (progressive overload). Weigh yourself daily under the same conditions and average it weekly to monitor progress.',
  };
};

// @desc    Generate personalized plan using Gemini API
// @route   POST /api/ai/generate
// @access  Private
const generatePlan = async (req, res, next) => {
  try {
    const { error } = aiPlanRequestSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const criteria = req.body;
    let generatedData = null;

    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          generationConfig: { responseMimeType: 'application/json' },
        });

        const prompt = `
          You are a professional, expert fitness trainer and nutritionist.
          Create a personalized fitness and diet plan based on the following user profile:
          - Age: ${criteria.age} years old
          - Gender: ${criteria.gender}
          - Height: ${criteria.height} cm
          - Weight: ${criteria.weight} kg
          - Goal: ${criteria.goal}
          - Activity Level: ${criteria.activityLevel}
          - Workout Days per week: ${criteria.workoutDays} days
          - Preferred Workout Duration: ${criteria.workoutDuration} minutes
          - Training Location: ${criteria.gymHome}
          - Equipment available: ${criteria.equipment ? criteria.equipment.join(', ') : 'None'}
          - Diet Preference: ${criteria.dietPreference}
          - Allergies: ${criteria.allergies ? criteria.allergies.join(', ') : 'None'}
          - Foods to Avoid: ${criteria.foodsToAvoid ? criteria.foodsToAvoid.join(', ') : 'None'}
          - Medical Conditions: ${criteria.medicalConditions ? criteria.medicalConditions.join(', ') : 'None'}

          Generate a complete plan. Follow these rules:
          1. Provide a weekly workout routine detailing matching exercises, sets, reps, and rest.
          2. Provide warm-up and cool-down guidelines.
          3. Provide a meal plan (breakfast, lunch, dinner, snacks) with calorie and macronutrient breakdowns (protein, carbs, fat) matching their caloric needs.
          4. Suggest safe and appropriate supplements if appropriate for their goals/preference.
          5. Ensure the plan strictly respects their medical conditions, allergies, and foods to avoid.

          Return a JSON object conforming exactly to this schema:
          {
            "workoutPlan": {
              "warmUp": "string detailing dynamic stretching",
              "coolDown": "string detailing static stretching",
              "weeklySchedule": [
                {
                  "day": "string day of week",
                  "workoutType": "string (e.g. Chest and Back)",
                  "exercises": [
                    { "name": "string", "sets": number, "reps": "string", "rest": "string" }
                  ]
                }
              ]
            },
            "dietPlan": {
              "dailyMeals": {
                "breakfast": { "meals": ["string"], "protein": number, "carbs": number, "fat": number, "calories": number },
                "lunch": { "meals": ["string"], "protein": number, "carbs": number, "fat": number, "calories": number },
                "dinner": { "meals": ["string"], "protein": number, "carbs": number, "fat": number, "calories": number },
                "snacks": { "meals": ["string"], "protein": number, "carbs": number, "fat": number, "calories": number }
              },
              "waterIntake": number, // in ml
              "supplementSuggestions": ["string"]
            },
            "dailyCalories": number,
            "protein": number, // total grams
            "carbs": number, // total grams
            "fat": number, // total grams
            "tips": ["string containing general suggestions"],
            "progressAdvice": "string detailing how to adapt the plan over time"
          }
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        generatedData = JSON.parse(text);
      } catch (geminiError) {
        console.error('Gemini API Error, falling back to local generator:', geminiError.message);
        generatedData = generateMockPlan(criteria);
      }
    } else {
      console.log('No GEMINI_API_KEY found, generating mock plan.');
      generatedData = generateMockPlan(criteria);
    }

    // Save plan to MongoDB
    const newPlan = await AIPlan.create({
      user: req.user._id,
      inputCriteria: criteria,
      ...generatedData,
    });

    res.status(201).json({
      success: true,
      data: newPlan,
      isMock: !genAI,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's previous plans
// @route   GET /api/ai/plans
// @access  Private
const getPlans = async (req, res, next) => {
  try {
    const plans = await AIPlan.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: plans,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get details of a specific generated plan
// @route   GET /api/ai/plans/:id
// @access  Private
const getPlanById = async (req, res, next) => {
  try {
    const plan = await AIPlan.findById(req.params.id);

    if (!plan) {
      res.status(404);
      throw new Error('Plan not found');
    }

    // Ensure user owns this plan (or is admin)
    if (plan.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to access this plan');
    }

    res.json({
      success: true,
      data: plan,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a plan
// @route   DELETE /api/ai/plans/:id
// @access  Private
const deletePlan = async (req, res, next) => {
  try {
    const plan = await AIPlan.findById(req.params.id);

    if (!plan) {
      res.status(404);
      throw new Error('Plan not found');
    }

    // Ensure user owns this plan (or is admin)
    if (plan.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to modify this plan');
    }

    await plan.deleteOne();

    res.json({
      success: true,
      message: 'Plan deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generatePlan,
  getPlans,
  getPlanById,
  deletePlan,
};
