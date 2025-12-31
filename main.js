const loadBtn = document.getElementById("loadTasksBtn");
const taskList = document.getElementById("taskList");
const statusMessage = document.getElementById("statusMessage");

const manager = new TaskManager();

loadBtn.addEventListener("click", async () => {
  statusMessage.textContent = "Loading tasks...";

  try {
    const rawTasks = await fetchTasks();

    // JSON requirement
    const jsonData = JSON.stringify(rawTasks);
    const parsedTasks = JSON.parse(jsonData);

    const taskObjects = parsedTasks.map(
      task => new Task(task.id, task.title, task.completed)
    );

    manager.setTasks(taskObjects);
    renderTasks();

    statusMessage.textContent = "";
  } catch (error) {
    statusMessage.textContent = "Error loading tasks";
  }
});

function renderTasks() {
  taskList.innerHTML = "";

  manager.tasks.forEach(task => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";

    if (task.completed) {
      taskDiv.classList.add("completed");
    }

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      manager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      manager.removeTask(task.id);
      renderTasks();
    });

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleBtn);
    taskDiv.appendChild(deleteBtn);

    taskList.appendChild(taskDiv);
  });
}
