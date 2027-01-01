import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import TaskForm from "./components/TaskForm";
import TaskBoard from "./components/TaskBoard";

function App() {
    const [tasks, setTasks] = useState(() => {
      const savedTasks = localStorage.getItem("studysync-tasks");

    if (savedTasks) {
      try {
        return JSON.parse(savedTasks).map((task) => ({
          ...task,
          status:
            task.status ||
            (task.completed ? "completed" : "todo")
        }));
      } catch {
        return [];
      }
    }

    return [];
  });

  const [search, setSearch] = useState("");

  // Save tasks to Local Storage
  useEffect(() => {
    localStorage.setItem(
      "studysync-tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Add new task
  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks((prevTasks)=> [...prevTasks, newTask]);
  };

    // Update task status
    const updateTaskStatus = (id, newStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((prevTasks)=>prevTasks.filter((task) => task.id !== id));
  };

    // Search tasks
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  const todoCount = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const progressCount = tasks.filter(
    (task) => task.status === "inprogress"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div>
      <Navbar />

      <main className="container">
        <h1>Daily Task Manager</h1>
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
            <h2>{todoCount}</h2>
            <p>To Do</p>
          </div>

          <div className="stat-card">
            <h2>{progressCount}</h2>
            <p>In Progress</p>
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

        {/* Search Tasks */}
        <input
          className="search-input"
          type="text"
          placeholder="Search your tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TaskBoard
          tasks={filteredTasks}
          updateTaskStatus={updateTaskStatus}
          deleteTask={deleteTask}
        />
      </main>
    </div>
  );
}

export default App;