// import express from "express";
// import Task from "../models/Task.js";

// const router = express.Router();

// // GET /tasks
// router.get("/", async (req, res) => {
//   try {
//     const tasks = await Task.find().sort({ createdAt: -1 });
//     res.json(tasks);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch tasks" });
//   }
// });

// // POST /tasks
// router.post("/", async (req, res) => {
//   try {
//     const { title, description, dueDatetime } = req.body;
//     const task = new Task({
//       title,
//       description,
//       dueDatetime: dueDatetime ? new Date(dueDatetime) : undefined,
//     });
//     await task.save();
//     res.status(201).json(task);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to create task" });
//   }
// });

// // PUT /tasks/:id  (update full task)
// router.put("/:id", async (req, res) => {
//   try {
//     const update = { ...req.body };
//     if (update.dueDatetime) update.dueDatetime = new Date(update.dueDatetime);
//     const task = await Task.findByIdAndUpdate(req.params.id, update, {
//       new: true,
//     });
//     res.json(task);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to update task" });
//   }
// });

// // DELETE /tasks/:id
// router.delete("/:id", async (req, res) => {
//   try {
//     await Task.findByIdAndDelete(req.params.id);
//     res.json({ ok: true });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to delete task" });
//   }
// });

// // NEW: PATCH /tasks/:id/toggle-complete
// router.patch("/:id/toggle-complete", async (req, res) => {
//   try {
//     const task = await Task.findById(req.params.id);
//     if (!task) return res.status(404).json({ error: "Task not found" });
//     task.completed = !task.completed;
//     await task.save();
//     res.json(task);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to toggle completion" });
//   }
// });

// export default router;

import express from "express";
import Task from "../models/Task.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// ALL TASK ROUTES REQUIRE USER AUTH
router.use(auth);

// GET /tasks  -> Get only the user's tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

//  POST /tasks -> Create task for logged-in user
router.post("/", async (req, res) => {
  try {
    const { title, description, dueDatetime } = req.body;

    const task = await Task.create({
      title,
      description,
      dueDatetime: dueDatetime ? new Date(dueDatetime) : undefined,
      userId: req.user.id,
    });

    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

// PUT /tasks/:id -> Update task (only user's task)
router.put("/:id", async (req, res) => {
  try {
    const update = { ...req.body };
    // Converts it from a string (sent by the client) into a JavaScript Date object.
    if (update.dueDatetime) {
      update.dueDatetime = new Date(update.dueDatetime);
    }

    // updating task in database
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      update,
      { new: true }
    );

    if (!task) return res.status(404).json({ error: "Task not found" });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to update task" });
  }
});

// DELETE /tasks/:id -> Only delete user's own task
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deleted) return res.status(404).json({ error: "Task not found" });

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete task" });
  }
});

// PATCH /tasks/:id/toggle-complete
router.patch("/:id/toggle-complete", async (req, res) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) return res.status(404).json({ error: "Task not found" });

    task.completed = !task.completed;
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle completion" });
  }
});

export default router;
