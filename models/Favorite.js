const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    workout: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workout',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate favoriting
FavoriteSchema.index({ user: 1, workout: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', FavoriteSchema);
