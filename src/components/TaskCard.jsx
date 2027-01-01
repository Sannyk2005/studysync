function TaskCard({ task, completeTask, deleteTask }) {
  return (
    <div className="task-card">
      <div>
        <h3 className={task.completed ? "completed" : ""}>
          {task.title}
        </h3>

        <span className={task.completed ? "done" : "pending"}>
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="actions">
        <button
          onClick={() => completeTask(task.id)}
          className="complete-btn"
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;