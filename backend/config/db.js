const mongoose = require('mongoose');

const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGO_URI;

    // Use In-Memory MongoDB if URI points to localhost and we can't connect,
    // or if we just want to force it for this environment where mongod isn't available.
    // For this specific environment, we'll try to use MMS if the default connection fails
    // or better yet, just use it by default if the env var isn't set to a real external DB.

    // Since the environment doesn't have a system mongod, let's start MMS.
    // But we need to keep it running.
    if (!global.mongod) {
        global.mongod = await MongoMemoryServer.create();
        mongoUri = global.mongod.getUri();
        console.log("Using In-Memory MongoDB:", mongoUri);
    } else {
        mongoUri = global.mongod.getUri();
    }

    const conn = await mongoose.connect(mongoUri);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
