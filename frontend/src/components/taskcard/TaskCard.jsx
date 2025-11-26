import "./TaskCard.css";

function TaskCard({ task, onEdit, onDelete, onToggleComplete }) {
  const now = new Date();
  const due = task.dueDatetime ? new Date(task.dueDatetime) : null;

  // Overdue tasks visually struck through but checkbox remains manual
  const isOverdue = due && due < now && !task.completed;
  const isDone = !!task.completed;

  return (
    <div
      className={`taskCard ${isOverdue ? "overdue" : ""} ${
        isDone ? "done" : ""
      }`}
    >
      <div className="taskRow">
        <label className="checkboxLabel">
          <input
            type="checkbox"
            checked={isDone}
            onChange={() => onToggleComplete && onToggleComplete(task)}
          />
          <span className="checkboxFake" />
        </label>

        <div className="taskMain">
          <h3
            className="taskTitle"
            style={{
              textDecoration: isOverdue || isDone ? "line-through" : "none",
              opacity: isOverdue || isDone ? 0.6 : 1,
            }}
          >
            {task.title}
          </h3>
          <p className="taskDesc">{task.description}</p>
          <p className="taskDate">
            {task.dueDatetime
              ? `Due: ${new Date(task.dueDatetime).toLocaleString()}`
              : "No due date"}
          </p>
        </div>
      </div>

      <div className="taskActions">
        <button className="editBtn" onClick={() => onEdit && onEdit(task)}>
          Edit
        </button>
        <button
          className="deleteBtn"
          onClick={() => onDelete && onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
