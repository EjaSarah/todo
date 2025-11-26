import { useEffect, useState, useRef } from "react";
import "./TaskList.css";
import api from "../../api";

import TaskCard from "../taskcard/TaskCard";
import TaskForm from "../taskform/TaskForm";
import DeleteModal from "../modal/DeleteModal";
import Spinner from "../spinner/Spinner";
import SearchFilterSort from "../controls/SearchFilterSort";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // NEW: search / filter / sort states
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");

  // Track notified tasks for due alerts
  const notifiedRef = useRef(new Set());

  const loadTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get("/tasks");
      setTasks(res.data || []);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();

    const interval = setInterval(() => {
      checkDueNotifications();
    }, 30000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Check and notify once when a task becomes due
  const checkDueNotifications = () => {
    const now = new Date();
    tasks.forEach((t) => {
      if (!t.dueDatetime || t.completed) return;

      const due = new Date(t.dueDatetime);

      if (due <= now && !notifiedRef.current.has(t._id)) {
        notifiedRef.current.add(t._id);
        alert(`Task due: ${t.title}`);
      }
    });
  };

  const handleSuccess = async () => {
    setEditingTask(null);
    await loadTasks();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await api.delete(`/tasks/${deleteId}`);
    setDeleteId(null);
    await loadTasks();
  };

  const handleToggleComplete = async (task) => {
    try {
      await api.patch(`/tasks/${task._id}/toggle-complete`);
      await loadTasks();
    } catch (err) {
      console.error("toggle error", err);
    }
  };

  // -----------------------------------------
  // SEARCH → FILTER → SORT
  // -----------------------------------------
  const filteredTasks = tasks
    .filter((task) => task.title.toLowerCase().includes(search.toLowerCase()))
    .filter((task) => {
      if (filter === "all") return true;
      if (filter === "completed") return task.completed;
      if (filter === "pending") return !task.completed;
      return true;
    })
    .sort((a, b) => {
      if (sort === "newest")
        return new Date(b.createdAt) - new Date(a.createdAt);

      if (sort === "oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);

      if (sort === "dueSoon")
        return (
          new Date(a.dueDatetime || Infinity) -
          new Date(b.dueDatetime || Infinity)
        );

      return 0;
    });

  return (
    <div className="task-list-wrapper">
      {/* Search + Filter + Sort */}
      <SearchFilterSort
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />

      {/* Task Form */}
      <TaskForm existingTask={editingTask} onSuccess={handleSuccess} />

      {/* List */}
      {loading ? (
        <Spinner />
      ) : (
        filteredTasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={(t) => setEditingTask(t)}
            onDelete={(id) => setDeleteId(id)}
            onToggleComplete={handleToggleComplete}
          />
        ))
      )}

      {/* Delete modal */}
      <DeleteModal
        open={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

export default TaskList;
