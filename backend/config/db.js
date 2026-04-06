const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.warn('Proceeding with MongoDB initialization. If you do not have MongoDB installed, please check the README for local setup instructions.');
  }
};

module.exports = connectDB;
