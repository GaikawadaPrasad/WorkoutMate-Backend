const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
      select: false, // Prevents returning password hash in queries by default
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    age: {
      type: Number,
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
    },
    height: {
      type: Number, // in cm
    },
    weight: {
      type: Number, // in kg
    },
    goal: {
      type: String, // Dynamic category slug/name
    },
    activityLevel: {
      type: String,
      enum: [
        'Sedentary (little or no exercise)',
        'Lightly Active (exercise 1-3 days/week)',
        'Moderately Active (exercise 3-5 days/week)',
        'Very Active (exercise 6-7 days/week)',
        'Extra Active (hard exercise daily or physical job)',
      ],
    },
    experienceLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
    },
    medicalConditions: {
      type: [String],
      default: [],
    },
    foodPreference: {
      type: String,
      enum: ['Veg', 'Non-Veg', 'Vegan', 'Pescatarian'],
      default: 'Veg',
    },
    allergies: {
      type: [String],
      default: [],
    },
    equipmentAvailable: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password using bcrypt
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
