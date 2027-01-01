import TaskCard from "./TaskCard";

function TaskBoard({ tasks, completeTask, deleteTask }) {
  return (
    <div className="task-board">
      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            completeTask={completeTask}
            deleteTask={deleteTask}
          />
        ))
      )}
    </div>
  );
}

export default TaskBoard;