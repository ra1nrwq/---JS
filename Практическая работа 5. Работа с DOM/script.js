const mainTitle = document.getElementById("main-title");
const firstParagraph = document.querySelector(".content-paragraph");
const allParagraphs = document.querySelectorAll(".content-paragraph");
console.log(allParagraphs);

mainTitle.textContent = "Осваиваем DOM!";
const demoLink = document.getElementById("demo-link");
demoLink.setAttribute("href", "https://www.google.com");
allParagraphs[1].textContent = "Это изменённый второй абзац.";

const newParagraph = document.createElement("p");
newParagraph.textContent = "Это совершенно новый абзац!";
const container = document.getElementById("container");
container.appendChild(newParagraph);

firstParagraph.classList.add("highlight");
setTimeout(() => {
  firstParagraph.classList.remove("highlight");
}, 2000);

const projectTitle = document.querySelector("#project-area h2");
projectTitle.addEventListener("click", () => {
  projectTitle.classList.toggle("hidden");
});

const actionButton = document.getElementById("action-button");
const resetButton = document.getElementById("reset-button");
actionButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "aliceblue";
});
resetButton.addEventListener("click", () => {
  location.reload();
});

const taskInput = document.getElementById("new-todo");
const addTaskButton = document.getElementById("add-todo");
const taskList = document.getElementById("todo-list");
let tasks = [];

loadTasks();
renderTasks();

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;
  const newTask = { id: Date.now(), text: text, completed: false };
  tasks.push(newTask);
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.style.marginLeft = "10px";
    li.addEventListener("click", () => toggleTask(task.id));
    deleteBtn.addEventListener("click", e => {
      e.stopPropagation();
      deleteTask(task.id);
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  if (confirm("Удалить задачу?")) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem("tasks");
  if (saved) tasks = JSON.parse(saved);
}

addTaskButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});
