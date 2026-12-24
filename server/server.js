import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const port = Number(process.env.PORT || 5000);
const mongoUri = process.env.MONGO_URI;

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

if (!mongoUri) {
  throw new Error("MONGO_URI must be set in the environment");
}

try {
  await mongoose.connect(mongoUri);
  app.listen(port, () => {
    console.log(`API listening on port ${port}`);
  });
} catch (error) {
  console.error("Failed to connect to MongoDB or start the API:", error);
  process.exit(1);
}
