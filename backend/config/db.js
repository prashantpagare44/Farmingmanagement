const mongoose = require("mongoose");
require('dotenv').config();

const Connectdb = async () => {
  try {
    console.log("📡 Trying to connect to MongoDB...");

    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log("MongoDB connected successfully!");
  } catch (err) {
    console.error(" MongoDB connection failed!");
    console.error(err.message); 
    process.exit(1); 
  }
};

module.exports = Connectdb;
