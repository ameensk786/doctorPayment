
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
      family: 4,
    });

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.log("Server:", address);
        console.log("Server Error:", server.error?.message);
      }
    }

    throw error;
  }
};

module.exports = connectDB;
