import React from "react";
import { updateTask } from "../api/api";

function TaskList({ tasks, reload }) {

  const changeStatus = async (id, status) => {
    await updateTask(id, status);
    reload();
  };

  return (
    <ul>
      {tasks.map(t => (
        <li key={t.id}>
          <b>{t.title}</b> [{t.status}]
          
          <button onClick={() => changeStatus(t.id, "in-progress")}>
            Start
          </button>

          <button onClick={() => changeStatus(t.id, "done")}>
            Done
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;