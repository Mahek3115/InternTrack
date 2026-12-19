const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the MONGODB_URI environment variable.
 * Fails fast with a clear error message if the variable is missing or unreachable.
 */
async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not defined. Please copy backend/.env.example to backend/.env and set your MongoDB connection string.'
    );
  }

  mongoose.set('strictQuery', true);

  const connection = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });

  const { host, name } = connection.connection;
  console.log(`MongoDB connected: ${host}/${name}`);

  return connection;
}

module.exports = connectDB;
