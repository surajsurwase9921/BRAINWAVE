document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  updateDateTime();
  setInterval(updateDateTime, 1000);
});

function updateDateTime() {
  let now = new Date();
  let date = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  let time = now.toLocaleTimeString();
  document.getElementById("dateTime").textContent = `${date} | ${time}`;
}

function addTask() {
  let taskInput = document.getElementById("task");
  let taskText = taskInput.value.trim();
  
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let task = { text: taskText, completed: false };
  saveTaskToLocalStorage(task);

  createTaskElement(task);
  taskInput.value = "";
}

function createTaskElement(task) {
  let taskList = document.getElementById("taskList");

  let li = document.createElement("li");
  li.className = "task";
  if (task.completed) li.classList.add("completed");
  
  let span = document.createElement("span");
  span.textContent = task.text;
  
  let completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.onclick = function() {
    li.classList.toggle("completed");
    updateTaskStatus(task.text);
  };

  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.onclick = function() {
    li.style.transform = "translateX(100%)";
    li.style.opacity = "0";
    setTimeout(() => {
      li.remove();
      deleteTaskFromLocalStorage(task.text);
    }, 300);
  };

  li.appendChild(span);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
}

function saveTaskToLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTaskElement(task));
}

function updateTaskStatus(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map(t => t.text === taskText ? { ...t, completed: !t.completed } : t);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function deleteTaskFromLocalStorage(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t.text !== taskText);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function updateProgressBar() {
  const totalTasks = document.querySelectorAll('.task').length;
  const completedTasks = document.querySelectorAll('.task.completed').length;
  const progressPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  document.getElementById('progressBar').style.width = progressPercent + '%';
}

