import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log("✅ MongoDB connected successfully");
    } catch (error) {
        console.log("❌ MongoDB connection error: ", error);
        process.exit(1); // Exit process with failure
        // status code 1 indicates failure
        // status code 0 indicates success
    }
}