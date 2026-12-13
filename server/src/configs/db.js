import mongoose from "mongoose";
import "dotenv/config";

function connectDB() {
    return  mongoose.connect(process.env.MONGO_URI);
}

export { connectDB };
