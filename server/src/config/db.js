import mongoose from "mongoose";

export async function connectDB(mongoUri) {
  if (!mongoUri) {
    console.warn("MONGODB_URI not provided. Server will run with mock seed responses only.");
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}
