const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return alert("Please enter a task!");

  const li = createTaskElement(taskText);
  taskList.appendChild(li);
  saveTask(taskText);
  taskInput.value = "";
}

function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;

  const del = document.createElement("span");
  del.textContent = "✖";
  del.classList.add("delete");

  del.addEventListener("click", () => {
    li.remove();
    deleteTask(taskText);
  });

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

  li.appendChild(del);
  return li;
}

function saveTask(taskText) {
  const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks.push(taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks.forEach(task => {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });
}

function deleteTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks = tasks.filter(t => t !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
