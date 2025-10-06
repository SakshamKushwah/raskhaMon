import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri =
      process.env.MONGO_URI ||
      "mongodb://moodmantra101_db_user:Raksha2025User@127.0.0.1:27017/rakshadb?authSource=rakshadb";

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

export default connectDB;
