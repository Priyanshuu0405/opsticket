const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['Admin', 'Operator'],
    required: true,
  },
  avatar: {
    type: String,
    default: 'https://via.placeholder.com/150', // Mock avatar URL
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
