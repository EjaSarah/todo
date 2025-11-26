import { useState, useEffect } from "react";
import "./TaskForm.css";
import api from "../../api";

function TaskForm({ existingTask, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDatetime: "",
    _id: null,
  });

  // Reset form when editingTask changes
  useEffect(() => {
    queueMicrotask(() => {
      if (existingTask) {
        setTask({
          title: existingTask.title || "",
          description: existingTask.description || "",
          dueDatetime: existingTask.dueDatetime || "",
          _id: existingTask._id || null,
        });
      } else {
        setTask({
          title: "",
          description: "",
          dueDatetime: "",
          _id: null,
        });
      }
    });
  }, [existingTask]);

  // Dynamically get min datetime for input
  const getMinDate = () => {
    const now = new Date();
    const tzOffset = now.getTimezoneOffset() * 60000; // adjust for local timezone
    const localISOTime = new Date(now - tzOffset).toISOString().slice(0, 16);
    return localISOTime;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent selecting a past date/time
    if (task.dueDatetime) {
      const now = new Date();
      const selectedDate = new Date(task.dueDatetime);
      if (selectedDate < now) {
        alert("Due date/time cannot be in the past!");
        return;
      }
    }

    setLoading(true);
    try {
      let response;

      if (task._id) {
        response = await api.put(`/tasks/${task._id}`, task);
      } else {
        response = await api.post(`/tasks`, task);
      }

      onSuccess && onSuccess(response.data);

      if (!task._id) {
        setTask({ title: "", description: "", dueDatetime: "", _id: null });
      }
    } catch (error) {
      console.error("Error saving task:", error);
    }
    setLoading(false);
  };

  return (
    <form className="taskForm" onSubmit={handleSubmit}>
      <h3>{task._id ? "Edit Task" : "Add Task"}</h3>

      <input
        type="text"
        name="title"
        placeholder="Task title"
        value={task.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Task description"
        value={task.description}
        onChange={handleChange}
        required
      />

      <input
        type="datetime-local"
        name="dueDatetime"
        min={getMinDate()}
        value={task.dueDatetime}
        onChange={handleChange}
        required
      />

      <button disabled={loading} type="submit">
        {loading ? "Saving..." : task._id ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
}

export default TaskForm;
