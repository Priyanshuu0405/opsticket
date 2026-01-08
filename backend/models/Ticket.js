const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Open', 'Active', 'Closed'],
    default: 'Open',
  },
  assignee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  slaDueAt: {
    type: Date,
    required: true,
  },
  resolvedAt: {
    type: Date,
  },
  isSlaBreached: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

// Middleware to check SLA breach before saving?
// For now, we'll rely on the seed script or a background job to set this.

module.exports = mongoose.model('Ticket', ticketSchema);
