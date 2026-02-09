import mongoose from "mongoose";

export const connectMongo = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    if (!mongoUrl) throw new Error("Missing MONGO_URL in .env");

    await mongoose.connect(mongoUrl);

    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

