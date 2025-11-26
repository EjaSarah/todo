// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import Task from "./models/Task.js";

// // …it loads environment variables from your .env file into process.env.
// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // MongoDB Atlas connection
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ Connected to MongoDB Atlas"))
//   .catch((err) => console.error("❌ MongoDB connection error:", err));

// // Routes

// // Create task
// app.post("/tasks", async (req, res) => {
//   try {
//     const task = await Task.create(req.body);
//     res.status(201).json(task);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Read all tasks
// app.get("/tasks", async (req, res) => {
//   try {
//     // Order them by createdAt from newest → oldest
//     const tasks = await Task.find().sort({ createdAt: -1 });
//     res.json(tasks);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Update task
// app.put("/tasks/:id", async (req, res) => {
//   try {
//     const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
//       new: true,
//     });
//     res.json(updatedTask);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Delete task
// app.delete("/tasks/:id", async (req, res) => {
//   try {
//     await Task.findByIdAndDelete(req.params.id);
//     res.json({ message: "Task deleted" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Start server

// app.listen(PORT, () =>
//   console.log(`Server running on http://localhost:${PORT}`)
// );

// for frotend
// fetch("http://localhost:3000/auth/login", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   credentials: "include", // IMPORTANT for cookies
//   body: JSON.stringify({ email, password }),
// });

// axios.post("http://localhost:3000/auth/login", { email, password }, {
//   withCredentials: true // important!
// });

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
