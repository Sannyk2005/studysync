
import TaskCard from "./TaskCard";

function TaskColumn({
  title,
  status,
  tasks,
  updateTaskStatus,
  deleteTask
}) {

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const taskId = Number(
      e.dataTransfer.getData("taskId")
    );

    if (taskId) {
      updateTaskStatus(taskId, status);
    }
  };

  return (
    <div
      className="task-column"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >

      <h2>{title}</h2>

      <p className="column-count">
        {tasks.length} tasks
      </p>

      {tasks.length === 0 && (
        <p className="empty-column">
          No tasks here
        </p>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          updateTaskStatus={updateTaskStatus}
          deleteTask={deleteTask}
        />
      ))}

    </div>
  );
}

export default TaskColumn;
