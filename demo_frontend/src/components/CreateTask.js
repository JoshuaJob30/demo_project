import React, { useState } from "react";
import { createTask } from "../api/api";

function CreateTask({ onTaskCreated }) {
  const [title, setTitle] = useState("");

  const handleCreate = async () => {
    if (!title) return;

    await createTask({ title });
    setTitle("");
    onTaskCreated();
  };

  return (
    <div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleCreate}>Add Task</button>
    </div>
  );
}

export default CreateTask;