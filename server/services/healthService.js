import mongoose from "mongoose";

export function getHealthStatus() {
  if (mongoose.connection.readyState !== 1) {
    const error = new Error("Database connection is unavailable");
    error.statusCode = 503;
    throw error;
  }

  return { status: "ok", database: "connected" };
}
