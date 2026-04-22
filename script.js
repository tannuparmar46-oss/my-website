let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

window.onload = function () {
  renderTasks();
};

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  tasks.push({ text: task, completed: false });

  saveTasks();
  renderTasks();

  input.value = "";
}

function setFilter(filter) {
  currentFilter = filter;
  renderTasks();
}

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks.filter(t => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  filtered.forEach(task => {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) li.classList.add("completed");

    // toggle complete
    span.onclick = function () {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    // edit (double click)
    span.ondblclick = function () {
      let input = document.createElement("input");
      input.value = task.text;

      li.replaceChild(input, span);

      input.onkeypress = function (e) {
        if (e.key === "Enter") {
          task.text = input.value;
          saveTasks();
          renderTasks();
        }
      };
    };

    let btn = document.createElement("button");
    btn.textContent = "X";

    btn.onclick = function (e) {
      e.stopPropagation();
      tasks.splice(tasks.indexOf(task), 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearAllTasks() {
  tasks = [];
  saveTasks();
  renderTasks();
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}