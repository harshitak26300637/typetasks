import {
  type Task,
  type TaskStatus,
  addTask,
  completeTask,
  filterByStatus,
} from "./model.js";
type FilterState = "all" | TaskStatus;

let tasks: Task[] = [];
let currentFilter: FilterState = "all";

// Typed DOM lookups (no any)
const taskForm = document.getElementById("task-form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;
const taskCount = document.getElementById("task-count") as HTMLSpanElement;
const filterButtons =
  document.querySelectorAll<HTMLButtonElement>(".filter-btn");

function formatStatus(status: TaskStatus): string {
  if (status === "todo") return "To Do";
  if (status === "in-progress") return "In Progress";
  return "Done";
}

function render(): void {
  const visibleTasks: Task[] =
    currentFilter === "all" ? tasks : filterByStatus(tasks, currentFilter);

  taskCount.textContent = `${visibleTasks.length} ${
    visibleTasks.length === 1 ? "task" : "tasks"
  }`;

  taskList.innerHTML = "";

  if (visibleTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "No tasks to display.";
    taskList.appendChild(empty);
    return;
  }

  for (const task of visibleTasks) {
    const li = document.createElement("li");
    li.className = `task-card ${task.status}`;

    const leftGroup = document.createElement("div");
    leftGroup.className = "task-left";

    const badge = document.createElement("span");
    badge.className = `status-badge badge-${task.status}`;
    badge.textContent = formatStatus(task.status);

    const titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    titleSpan.textContent = task.title;

    leftGroup.append(badge, titleSpan);

    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "complete-btn";
    completeBtn.textContent = task.status === "done" ? "Done ✓" : "Mark Done";
    completeBtn.disabled = task.status === "done";

    completeBtn.addEventListener("click", () => {
      tasks = completeTask(tasks, task.id);
      render();
    });

    li.append(leftGroup, completeBtn);
    taskList.appendChild(li);
  }
}

// Add task event
taskForm.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  tasks = addTask(tasks, title);
  titleInput.value = "";
  render();
});

// Filter chip events
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.status as FilterState;
    currentFilter = selected;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    render();
  });
});

// Seed initial tasks using your typed addTask function
tasks = addTask(tasks, "Review TypeScript interfaces");
tasks = addTask(tasks, "Test task filtering and completion");
render();
