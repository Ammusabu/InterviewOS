import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase(): Promise<void> {
  try {
    console.log("1. connectDatabase() called");

    console.log(
      "2. URI:",
      env.mongoUri.replace(/:[^@]+@/, ":******@")
    );

    console.log("3. Calling mongoose.connect()...");

    await mongoose.connect(env.mongoUri);

    console.log("4. ✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB");
    console.error(error);

    process.exit(1);
  }
}