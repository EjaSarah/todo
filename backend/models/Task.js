// import mongoose from "mongoose";

// const taskSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     description: { type: String, required: true },
//     dueDatetime: { type: Date, required: true },
//     completed: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );
// // Prevent model overwrite on hot reload
// export default mongoose.models.Task || mongoose.model("Task", taskSchema);

import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    dueDatetime: { type: Date, required: true },
    completed: { type: Boolean, default: false },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);
// Prevent model overwrite on hot reload
export default mongoose.models.Task || mongoose.model("Task", taskSchema);
