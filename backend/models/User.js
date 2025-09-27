const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  googleId: {
    type: String,
    sparse: true,
    unique: true,
  },
  phone: {
    type: String,
    sparse: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  profilePicture: {
    type: String,
  },
  languagePreference: {
    type: String,
    enum: ['en', 'ml', 'hi'],
    default: 'en',
  },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;