const Category = require('../models/Category');
const Food = require('../models/Food');
const Workout = require('../models/Workout');

const initialCategories = [
  // Goals & Training styles
  { name: 'Fat Loss', type: 'goal' },
  { name: 'Weight Loss', type: 'goal' },
  { name: 'Muscle Gain', type: 'goal' },
  { name: 'Bulk', type: 'goal' },
  { name: 'Cutting', type: 'goal' },
  { name: 'Strength', type: 'goal' },
  { name: 'Endurance', type: 'goal' },
  { name: 'Cardio', type: 'goal' },
  { name: 'Flexibility', type: 'goal' },
  { name: 'Home Workout', type: 'goal' },
  { name: 'Gym Workout', type: 'goal' },
  { name: 'Full Body', type: 'goal' },
  { name: 'Upper Body', type: 'goal' },
  { name: 'Lower Body', type: 'goal' },

  // Muscle Groups
  { name: 'Chest', type: 'muscle' },
  { name: 'Back', type: 'muscle' },
  { name: 'Legs', type: 'muscle' },
  { name: 'Arms', type: 'muscle' },
  { name: 'Shoulder', type: 'muscle' },
  { name: 'Abs', type: 'muscle' },
  { name: 'Triceps', type: 'muscle' },
  { name: 'Biceps', type: 'muscle' },
  { name: 'Glutes', type: 'muscle' },

  // Difficulties
  { name: 'Beginner', type: 'difficulty' },
  { name: 'Intermediate', type: 'difficulty' },
  { name: 'Advanced', type: 'difficulty' },

  // Equipment
  { name: 'Bodyweight', type: 'equipment' },
  { name: 'Dumbbells', type: 'equipment' },
  { name: 'Barbell', type: 'equipment' },
  { name: 'Kettlebell', type: 'equipment' },
  { name: 'Pull-up Bar', type: 'equipment' },
  { name: 'Resistance Band', type: 'equipment' },
  { name: 'Gym Machine', type: 'equipment' },
];

const initialFoods = [
  { name: 'Grilled Chicken Breast', protein: 31, carbs: 0, fat: 3.6, calories: 165, mealType: 'Lunch', vegNonVeg: 'Non-Veg', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop&q=60' },
  { name: 'Boiled Eggs (2)', protein: 12.6, carbs: 1.1, fat: 10.6, calories: 155, mealType: 'Breakfast', vegNonVeg: 'Non-Veg', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60' },
  { name: 'Oatmeal with Almond Milk', protein: 6, carbs: 32, fat: 4.5, calories: 190, mealType: 'Breakfast', vegNonVeg: 'Vegan', image: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=500&auto=format&fit=crop&q=60' },
  { name: 'Brown Rice (Cooked)', protein: 2.6, carbs: 23, fat: 0.9, calories: 111, mealType: 'Lunch', vegNonVeg: 'Vegan', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&auto=format&fit=crop&q=60' },
  { name: 'Baked Salmon Fillet', protein: 22, carbs: 0, fat: 13, calories: 206, mealType: 'Dinner', vegNonVeg: 'Non-Veg', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=60' },
  { name: 'Sautéed Tofu', protein: 15, carbs: 4.3, fat: 8.6, calories: 144, mealType: 'Dinner', vegNonVeg: 'Vegan', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=60' },
  { name: 'Mixed Almonds', protein: 21, carbs: 22, fat: 49, calories: 579, mealType: 'Snack', vegNonVeg: 'Vegan', image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500&auto=format&fit=crop&q=60' },
  { name: 'Whey Protein Shake', protein: 25, carbs: 3, fat: 1.5, calories: 120, mealType: 'Snack', vegNonVeg: 'Veg', image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?w=500&auto=format&fit=crop&q=60' },
  { name: 'Paneer Tikka (Grilled)', protein: 18, carbs: 6, fat: 20, calories: 276, mealType: 'Lunch', vegNonVeg: 'Veg', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&auto=format&fit=crop&q=60' },
  { name: 'Avocado Salad', protein: 2, carbs: 9, fat: 15, calories: 160, mealType: 'Dinner', vegNonVeg: 'Vegan', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=60' },
];

const initialWorkouts = [
  {
    title: 'Push-Up Mastery',
    description: 'A classic bodyweight routine targeting chest, shoulders, and triceps. Great for strength and endurance.',
    goal: ['Strength', 'Home Workout', 'Chest', 'Upper Body'],
    difficulty: 'Beginner',
    muscleGroup: ['Chest', 'Shoulder', 'Triceps'],
    equipment: ['Bodyweight'],
    duration: 15,
    caloriesBurned: 120,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&auto=format&fit=crop&q=60',
    steps: [
      'Get down on all fours, placing your hands slightly wider than your shoulders.',
      'Straighten your arms and legs so that your body is in a straight line.',
      'Lower your body until your chest nearly touches the floor.',
      'Pause, then push yourself back up to the starting position.'
    ],
    tips: [
      'Keep your core engaged throughout.',
      'Don’t let your lower back sag.',
      'Breathe in as you lower, breathe out as you push up.'
    ]
  },
  {
    title: 'Dumbbell Bench Press Routine',
    description: 'An essential gym routine for building chest size, strength, and symmetry using dumbbells.',
    goal: ['Muscle Gain', 'Gym Workout', 'Chest', 'Upper Body'],
    difficulty: 'Intermediate',
    muscleGroup: ['Chest', 'Shoulder', 'Triceps'],
    equipment: ['Dumbbells', 'Gym Machine'],
    duration: 30,
    caloriesBurned: 240,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=60',
    steps: [
      'Lie flat on a bench with a dumbbell in each hand, resting on your thighs.',
      'Bring the dumbbells up to shoulder width, rotating your wrists so palms face forward.',
      'Lower the dumbbells slowly to your chest, keeping elbows at a 45-degree angle.',
      'Push the dumbbells back up to the starting position.'
    ],
    tips: [
      'Press your feet firmly into the floor.',
      'Do not lock your elbows at the top.',
      'Control the descent to protect shoulders.'
    ]
  },
  {
    title: 'Dumbbell Goblet Squat',
    description: 'A powerful lower body exercise targeting the quads, hamstrings, and glutes. Great for home or gym.',
    goal: ['Legs', 'Lower Body', 'Strength', 'Home Workout'],
    difficulty: 'Beginner',
    muscleGroup: ['Legs', 'Glutes'],
    equipment: ['Dumbbells'],
    duration: 20,
    caloriesBurned: 160,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=500&auto=format&fit=crop&q=60',
    steps: [
      'Stand with feet slightly wider than shoulder-width apart, holding a dumbbell vertically at your chest.',
      'Hinge at the hips and bend the knees to lower into a deep squat position.',
      'Keep your chest up and elbows inside your knees.',
      'Drive through your heels to return to the starting position.'
    ],
    tips: [
      'Keep your back straight and gaze forward.',
      'Ensure knees track in line with toes.',
      'Breathe in on the way down, out on the way up.'
    ]
  },
  {
    title: 'High-Intensity Interval Cardio',
    description: 'An intense full-body cardio workout to burn maximum calories and boost cardiovascular endurance.',
    goal: ['Cardio', 'Fat Loss', 'Full Body', 'Home Workout'],
    difficulty: 'Advanced',
    muscleGroup: ['Legs', 'Abs'],
    equipment: ['Bodyweight'],
    duration: 25,
    caloriesBurned: 350,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=500&auto=format&fit=crop&q=60',
    steps: [
      'Start with 45 seconds of high knees, followed by 15 seconds rest.',
      'Perform 45 seconds of burpees, followed by 15 seconds rest.',
      'Perform 45 seconds of mountain climbers, followed by 15 seconds rest.',
      'Perform 45 seconds of jumping squats, followed by 15 seconds rest.',
      'Repeat the entire circuit for 5 rounds.'
    ],
    tips: [
      'Keep the intensity high during active periods.',
      'Maintain correct posture even when tired.',
      'Hydrate small sips during rest.'
    ]
  },
  {
    title: 'Pull-up Progression Workout',
    description: 'A pull-up program focused on developing back width, lat strength, and arm endurance.',
    goal: ['Strength', 'Back', 'Upper Body', 'Gym Workout'],
    difficulty: 'Intermediate',
    muscleGroup: ['Back', 'Biceps'],
    equipment: ['Pull-up Bar'],
    duration: 20,
    caloriesBurned: 180,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=500&auto=format&fit=crop&q=60',
    steps: [
      'Hang from a pull-up bar with an overhand grip, hands slightly wider than shoulder-width.',
      'Pull your shoulder blades down and back.',
      'Pull your chest up toward the bar, driving your elbows down toward your ribs.',
      'Lower yourself back down with control to a full hang.'
    ],
    tips: [
      'Avoid swinging or using momentum (kipping).',
      'If unable to perform full pull-ups, use a resistance band for assistance.',
      'Keep your core braced.'
    ]
  }
];

const seedDatabase = async () => {
  try {
    const categoryCount = await Category.countDocuments({});
    if (categoryCount === 0) {
      console.log('Seeding Categories...');
      // Convert names to slugs
      const categoriesToInsert = initialCategories.map((cat) => ({
        ...cat,
        slug: cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      }));
      await Category.insertMany(categoriesToInsert);
      console.log('Categories seeded!');
    }

    const foodCount = await Food.countDocuments({});
    if (foodCount === 0) {
      console.log('Seeding Foods...');
      await Food.insertMany(initialFoods);
      console.log('Foods seeded!');
    }

    const workoutCount = await Workout.countDocuments({});
    if (workoutCount === 0) {
      console.log('Seeding Workouts...');
      await Workout.insertMany(initialWorkouts);
      console.log('Workouts seeded!');
    }
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
};

module.exports = seedDatabase;
