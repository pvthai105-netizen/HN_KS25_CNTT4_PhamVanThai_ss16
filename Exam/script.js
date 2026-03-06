const taskInput = document.getElementById("taskInput");
const addBtn = document.querySelector("button");
const taskList = document.getElementById("taskList");

const tasks = [];

const renderTasks = () => {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task;

    taskList.appendChild(li);
  });
};

addBtn.addEventListener("click", () => {
  const value = taskInput.value.trim();

  if (value === "") return;

  tasks.push(value);

  renderTasks();

  taskInput.value = "";
});
