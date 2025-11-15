import mongoose from "mongoose";
import { config } from "./config.js";

export async function connectToDatabase(): Promise<void> {
  await mongoose.connect(config.mongoUri);
}






