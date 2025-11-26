// https://todo-three-henna-34.vercel.app/

// https://todo-backend-oa6tuwhfi-sarah-ejas-projects.vercel.app/
// https://todo-frontend-3iy7xn5uo-sarah-ejas-projects.vercel.app/auth

// https://todo-self-mu.vercel.app/ https://todo-three-henna-34.vercel.app/

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

// loads environment variables from a .env file into process.env.
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL, // frontend URL
    credentials: true, // allow cookies to be sent
  })
);

app.use(express.json());
app.use(cookieParser());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/auth", authRoutes); // register & login
app.use("/tasks", taskRoutes); // all task routes (protected by auth middleware)

// simple check to see if the backend port is reachable on 3000
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Start server
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
