import { useState } from "react";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskBoard from "./components/TaskBoard";

function App() {
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks([...tasks, newTask]);
  };

  // Complete or undo task
  const completeTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div>
      <Navbar />

      <main className="container">
        <h1>My Study Task Board</h1>
        <p className="subtitle">
          Organize your learning, one task at a time.
        </p>

        {/* Task Statistics */}
        <div className="stats">
          <div className="stat-card">
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{pendingCount}</h2>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h2>{completedCount}</h2>
            <p>Completed</p>
          </div>
        </div>

        <TaskForm addTask={addTask} />

        <TaskBoard
          tasks={tasks}
          completeTask={completeTask}
          deleteTask={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;