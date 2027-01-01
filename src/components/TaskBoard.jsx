
import TaskColumn from "./TaskColumn";

function TaskBoard({
  tasks,
  updateTaskStatus,
  deleteTask
}) {

  const columns = [
    {
      title: "To Do",
      status: "todo"
    },
    {
      title: "In Progress",
      status: "inprogress"
    },
    {
      title: "Completed",
      status: "completed"
    }
  ];

  return (
    <div className="task-board">

      {columns.map((column) => {

        const columnTasks = tasks.filter(
          (task) => task.status === column.status
        );

        return (
          <TaskColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={columnTasks}
            updateTaskStatus={updateTaskStatus}
            deleteTask={deleteTask}
          />
        );

      })}

    </div>
  );
}

export default TaskBoard;
