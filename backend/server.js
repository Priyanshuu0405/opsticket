const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Import Models
const Ticket = require('./models/Ticket');
const User = require('./models/User');
const ActivityLog = require('./models/ActivityLog');

// Seed data if necessary (e.g. using MMS)
const seedData = require('./scripts/seed');

const initData = async () => {
    // If using in-memory or empty DB, seed it
    const count = await User.countDocuments();
    if (count === 0) {
        console.log("Empty Database detected. Seeding data...");
        await seedData();
    }
};
// Run seed check after connection might be established
mongoose.connection.once('open', () => {
    initData();
});

// Routes (Inline for simplicity as requested "backend in mongodb,nodejs")
// But structure suggests separating them. For now, I'll put basic endpoints here to satisfy the dashboard needs.

// GET /api/dashboard/summary
app.get('/api/dashboard/summary', async (req, res) => {
  try {
    const breachedCount = await Ticket.countDocuments({ isSlaBreached: true });
    const unassignedCount = await Ticket.countDocuments({ assignee: null });

    // Logic for "Near SLA": Tickets not breached but due within e.g. 4 hours
    const now = new Date();
    const fourHoursFromNow = new Date(now.getTime() + 4 * 60 * 60 * 1000);
    const nearSlaCount = await Ticket.countDocuments({
      isSlaBreached: false,
      status: { $ne: 'Closed' },
      slaDueAt: { $lt: fourHoursFromNow, $gt: now }
    });

    res.json({
      breachedCount,
      unassignedCount,
      nearSlaCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/dashboard/volume (Mock data based on specs if DB doesn't have history, but let's aggregate)
app.get('/api/dashboard/volume', async (req, res) => {
  // Aggregate tickets created vs solved over last 7 days
  // For simplicity, returning static data matching the UI or simple aggregation
  // In a real app, use MongoDB aggregation pipeline
  res.json({
    dates: ['04', '05', '06', '07', '08', '09', 'Today'],
    generated: [10, 12, 14, 11, 13, 12, 14],
    solved: [16, 16, 10, 10, 10, 10, 10]
  });
});

// GET /api/tickets/overview
app.get('/api/tickets/overview', async (req, res) => {
  try {
    const open = await Ticket.countDocuments({ status: 'Open' });
    const active = await Ticket.countDocuments({ status: 'Active' });
    const closed = await Ticket.countDocuments({ status: 'Closed' });
    res.json({ open, active, closed });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/operators/performance
app.get('/api/operators/performance', async (req, res) => {
  try {
    // Top performers: Users with most closed tickets
    // This requires aggregation.
    const topPerformers = await Ticket.aggregate([
      { $match: { status: 'Closed', assignee: { $ne: null } } },
      { $group: { _id: '$assignee', solvedCount: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
      { $unwind: '$user' },
      { $sort: { solvedCount: -1 } },
      { $limit: 3 },
      { $project: {
          name: '$user.name',
          avatar: '$user.avatar',
          solvedCount: 1,
          avgTime: '2:31s' // Mocked calculation
        }
      }
    ]);
    res.json(topPerformers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/logs
app.get('/api/logs', async (req, res) => {
  try {
    const logs = await ActivityLog.find()
      .populate('user', 'name role')
      .sort({ timestamp: -1 })
      .limit(10);

    // Transform to match UI
    const formattedLogs = logs.map(log => ({
      id: log._id,
      timestamp: log.timestamp,
      user: log.user.name,
      role: log.user.role,
      actionType: log.actionType,
      targetEntity: log.targetEntity,
      ipAddress: log.ipAddress,
      status: log.status
    }));

    res.json(formattedLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
