import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected Successfully");
  } catch (error) {
    console.log("MongoDB connection failed: ", error);
    process.exit(1);
  }
};
