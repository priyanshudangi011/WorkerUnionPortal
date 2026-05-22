import config from "./config.js";
import mongoose from "mongoose";

async function connectDB() {
  try {
    const res = await mongoose.connect(config.MONGO_URI);

    if (res) {
      console.log("Database connected successfully");
    }
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

export default connectDB;