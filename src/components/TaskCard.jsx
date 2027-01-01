function TaskCard({ task, updateTaskStatus, deleteTask }) {

    const handleDragStart = (e) => {
        e.dataTransfer.setData(
            "taskId",
             String(task.id)
    );

    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="task-card"
      draggable="true"
      onDragStart={handleDragStart}
    >

      <h3>{task.title}</h3>

      <div className="actions">

        {task.status !== "todo" && (
          <button
            onClick={() =>
              updateTaskStatus(task.id, "todo")
            }
          >
            To Do
          </button>
        )}

        {task.status !== "inprogress" && (
          <button
            onClick={() =>
              updateTaskStatus(task.id, "inprogress")
            }
          >
            In Progress
          </button>
        )}

        {task.status !== "completed" && (
          <button
            onClick={() =>
              updateTaskStatus(task.id, "completed")
            }
          >
            Complete
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;