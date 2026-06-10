const BASE_URL = "http://localhost:8000";

export async function getTasks() {
  const res = await fetch(`${BASE_URL}/tasks`);
  return res.json();
}

export async function createTask(data) {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateTask(id, status) {
  await fetch(`${BASE_URL}/tasks/${id}/${status}`, {
    method: "PUT"
  });
}