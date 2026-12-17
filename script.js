const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearCompletedBtn = document.getElementById("clearCompleted");
const dateElement = document.getElementById("date");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const task = {
    id: Date.now(),
    name: taskText,
    completed: false,
  };

  tasks.push(task);

  saveTasks();

  taskInput.value = "";

  displayTasks();
}

function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.classList.add("task");

    if (task.completed) {
      li.classList.add("completed");
    }

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.classList.add("task-checkbox");
    checkbox.checked = task.completed;

    const taskName = document.createElement("span");

    taskName.classList.add("task-name");
    taskName.textContent = task.name;

    const deleteButton = document.createElement("button");

    deleteButton.classList.add("delete-btn");
    deleteButton.textContent = "🗑️";

    checkbox.addEventListener("change", function () {
      task.completed = checkbox.checked;

      saveTasks();

      displayTasks();
    });

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (item) {
        return item.id !== task.id;
      });

      saveTasks();

      displayTasks();
    });

    li.appendChild(checkbox);
    li.appendChild(taskName);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });

  updateTaskCount();
}

function updateTaskCount() {
  const remainingTasks = tasks.filter(function (task) {
    return !task.completed;
  }).length;

  taskCount.textContent =
    remainingTasks +
    (remainingTasks === 1 ? " task remaining" : " tasks remaining");
}

clearCompletedBtn.addEventListener("click", function () {
  tasks = tasks.filter(function (task) {
    return !task.completed;
  });

  saveTasks();

  displayTasks();
});

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

dateElement.textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

displayTasks();
