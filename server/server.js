import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";

// Routes
import auth_routes from "./routes/auth_routes.js";
import product_routes from "./routes/product_routes.js";
import category_routes from "./routes/category_routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // frontend origin
    credentials: true, // allow cookies/credentials
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", auth_routes);
app.use("/api/products", product_routes);
app.use("/api/categories", category_routes);

// Connect to MongoDB
const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
