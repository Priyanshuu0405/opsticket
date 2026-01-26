const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  actionType: {
    type: String,
    required: true,
  },
  targetEntity: {
    type: String, // e.g., "Ticket #6207"
    required: true,
  },
  ipAddress: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Success', 'Failed'],
    default: 'Success',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('ActivityLog', activityLogSchema);
