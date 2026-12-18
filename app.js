
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskPriority = document.querySelector("#task-priority");
const taskList = document.querySelector("#task-list");
const taskFilter = document.querySelector("#task-filter");
const emptyMessage = document.querySelector("#empty-message");

const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const completedCount = document.querySelector("#completed-count");

let tasks = loadTasks();

// Load previously saved tasks from browser storage.
function loadTasks() {
  try {
    const savedTasks = localStorage.getItem("task-manager-tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    return [];
  }
}

// Save the current task list in browser storage.
function saveTasks() {
  localStorage.setItem(
    "task-manager-tasks",
    JSON.stringify(tasks)
  );
}

// Update the task totals shown above the task list.
function updateStatistics() {
  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = tasks.length - completed;

  totalCount.textContent = tasks.length;
  pendingCount.textContent = pending;
  completedCount.textContent = completed;
}

// Display tasks according to the selected filter.
function renderTasks() {
  taskList.replaceChildren();

  const filter = taskFilter.value;

  const visibleTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;

    return true;
  });

  emptyMessage.hidden = visibleTasks.length > 0;

  emptyMessage.textContent = tasks.length === 0
    ? "No tasks yet. Add your first task above."
    : "No tasks match this filter.";

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");

    item.className = task.completed
      ? "task-item completed"
      : "task-item";

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.setAttribute(
      "aria-label",
      `Mark ${task.text} as completed`
    );

    checkbox.addEventListener(
      "change",
      () => toggleTask(task.id)
    );

    const text = document.createElement("span");

    text.className = "task-text";
    text.textContent = task.text;

    const priority = document.createElement("span");

    priority.className = `task-priority ${task.priority || "medium"}`;
    priority.textContent = `${(task.priority || "medium").toUpperCase()} PRIORITY`;

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener(
      "click",
      () => deleteTask(task.id)
    );

    item.append(checkbox, text, priority,deleteButton);
    taskList.append(item);
  });

  updateStatistics();
}

// Add a new task to the task list.
// Add a new task to the task list.
function addTask(text, priority) {
  const task = {
    id: crypto.randomUUID(),
    text,
    priority,
    completed: false
  };

  tasks.push(task);

  saveTasks();
  renderTasks();
}

// Change a task between pending and completed.
function toggleTask(taskId) {
  tasks = tasks.map((task) =>
    task.id === taskId
      ? { ...task, completed: !task.completed }
      : task
  );

  saveTasks();
  renderTasks();
}

// Remove a task from the task list.
function deleteTask(taskId) {
  tasks = tasks.filter(
    (task) => task.id !== taskId
  );

  saveTasks();
  renderTasks();
}

// Handle submission of the new-task form.
// Handle submission of the new-task form.
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();
  const priority = taskPriority.value;

  if (!text) return;

  addTask(text, priority);

  taskInput.value = "";
  taskPriority.value = "medium";
  taskInput.focus();
});

// Re-render the list when the filter changes.
taskFilter.addEventListener(
  "change",
  renderTasks
);

// Show the saved tasks when the application first opens.
renderTasks();
// Dark Mode functionality
const themeToggle = document.getElementById("theme-toggle");

// Apply the saved theme when the page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle between light and dark themes
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});