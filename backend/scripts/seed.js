const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Ticket = require('../models/Ticket');
const ActivityLog = require('../models/ActivityLog');
const connectDB = require('../config/db');

dotenv.config();

const seedData = async () => {
  await connectDB();

  try {
    // Clear existing data
    await User.deleteMany({});
    await Ticket.deleteMany({});
    await ActivityLog.deleteMany({});

    console.log('Data Cleared...');

    // Create Users
    const users = await User.insertMany([
      { name: 'Patel Tirth', role: 'Admin', avatar: 'https://via.placeholder.com/150' },
      { name: 'John Doe', role: 'Operator', avatar: 'https://via.placeholder.com/150' },
      { name: 'Jane Smith', role: 'Operator', avatar: 'https://via.placeholder.com/150' },
    ]);

    const adminUser = users[0];
    const operator1 = users[1];

    console.log('Users Created...');

    // Create Tickets
    const tickets = [];
    const now = new Date();

    // Breached Tickets
    for (let i = 0; i < 12; i++) {
      tickets.push({
        title: `Breached Ticket ${i}`,
        status: 'Open',
        assignee: operator1._id,
        slaDueAt: new Date(now.getTime() - 24 * 60 * 60 * 1000), // Due yesterday
        isSlaBreached: true,
      });
    }

    // Near SLA Tickets
    for (let i = 0; i < 16; i++) {
      tickets.push({
        title: `Urgent Ticket ${i}`,
        status: 'Active',
        assignee: adminUser._id, // Admin handles some too?
        slaDueAt: new Date(now.getTime() + 1 * 60 * 60 * 1000), // Due in 1 hour
        isSlaBreached: false,
      });
    }

    // Unassigned Tickets
    for (let i = 0; i < 15; i++) {
      tickets.push({
        title: `Unassigned Ticket ${i}`,
        status: 'Open',
        assignee: null,
        slaDueAt: new Date(now.getTime() + 48 * 60 * 60 * 1000),
        isSlaBreached: false,
      });
    }

    // Closed Tickets (for stats)
    for (let i = 0; i < 29; i++) {
      tickets.push({
        title: `Closed Ticket ${i}`,
        status: 'Closed',
        assignee: operator1._id,
        slaDueAt: new Date(now.getTime() - 48 * 60 * 60 * 1000),
        resolvedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
        isSlaBreached: false,
      });
    }

    await Ticket.insertMany(tickets);
    console.log('Tickets Created...');

    // Create Activity Logs
    const logs = [];
    for (let i = 0; i < 5; i++) {
      logs.push({
        user: adminUser._id,
        actionType: 'Ticket Updated',
        targetEntity: 'Ticket #6207',
        ipAddress: '147.84.220.113',
        status: i % 2 === 0 ? 'Success' : 'Failed',
        timestamp: new Date(),
      });
    }

    await ActivityLog.insertMany(logs);
    console.log('Activity Logs Created...');

    console.log('Data Imported Successfully!');
    if (require.main === module) {
      process.exit();
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    if (require.main === module) {
      process.exit(1);
    }
  }
};

if (require.main === module) {
  seedData();
}

module.exports = seedData;
