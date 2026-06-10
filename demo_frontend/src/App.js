import React, { useEffect, useState } from "react";
import { getTasks } from "./api/api";
import CreateTask from "./components/CreateTask";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h1>Task Manager</h1>

      <CreateTask onTaskCreated={loadTasks} />

      <TaskList tasks={tasks} reload={loadTasks} />
    </div>
  );
}

export default App;