const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
let tasks = [];

addBtn.addEventListener("click", addTask);

function addTask() {
  const task = input.value.trim();
  if (!task) return; // ignore empty

  tasks.push(task);

  const li = document.createElement("li");
  li.innerText = task;
  taskList.appendChild(li);

  input.value = "";
}
