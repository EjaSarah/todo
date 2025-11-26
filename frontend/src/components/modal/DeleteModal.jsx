import "./DeleteModal.css";

function DeleteModal({ open, onClose, onConfirm }) {
  if (!open) return null;

  return (
    <div className="modalOverlay">
      <div className="modalBox">
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete this task?</p>

        <div className="modalActions">
          <button className="btn cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn delete" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
