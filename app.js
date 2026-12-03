import { addTask, completeTask, filterByStatus, } from "./model.js";
let tasks = [];
let currentFilter = "all";
// Typed DOM lookups (no any)
const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter-btn");
function formatStatus(status) {
    if (status === "todo")
        return "To Do";
    if (status === "in-progress")
        return "In Progress";
    return "Done";
}
function render() {
    const visibleTasks = currentFilter === "all" ? tasks : filterByStatus(tasks, currentFilter);
    taskCount.textContent = `${visibleTasks.length} ${visibleTasks.length === 1 ? "task" : "tasks"}`;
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
taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (!title)
        return;
    tasks = addTask(tasks, title);
    titleInput.value = "";
    render();
});
// Filter chip events
filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const selected = btn.dataset.status;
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
//# sourceMappingURL=app.js.map