const API_URL = "http://localhost:4000/graphql";

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

// Fetch All Tasks
async function fetchTasks() {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query {
            tasks {
              id
              title
              completed
            }
          }
        `,
      }),
    });

    const { data } = await res.json();
    renderTasks(data.tasks);
  } catch (err) {
    console.error("Error fetching tasks:", err);
  }
}

// Add Task
async function addTask() {
  const title = taskInput.value.trim();

  if (!title) return;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          mutation {
            createTask(title: "${title}") {
              id
            }
          }
        `,
      }),
    });

    taskInput.value = "";
    fetchTasks();
  } catch (err) {
    console.error("Error adding task:", err);
  }
}

// Toggle Task
async function toggleTask(id) {
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          mutation {
            toggleTask(id: "${id}") {
              id
            }
          }
        `,
      }),
    });

    fetchTasks();
  } catch (err) {
    console.error("Error toggling task:", err);
  }
}

// Delete Task
async function deleteTask(id) {
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          mutation {
            deleteTask(id: "${id}")
          }
        `,
      }),
    });

    fetchTasks();
  } catch (err) {
    console.error("Error deleting task:", err);
  }
}

// Render UI
function renderTasks(tasks) {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center p-2 border-b";

    li.innerHTML = `
      <span onclick="toggleTask('${task.id}')"
            class="cursor-pointer ${
              task.completed ? "line-through text-gray-400" : ""
            }">
        ${task.title}
      </span>
      <button onclick="deleteTask('${task.id}')"
              class="text-red-500 font-bold">
        X
      </button>
    `;

    taskList.appendChild(li);
  });
}

// Initial Load
fetchTasks();
