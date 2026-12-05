const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (taskText === "") {
    return;
  }

  const taskItem = document.createElement("li");
  const taskLabel = document.createElement("span");
  taskLabel.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete task: ${taskText}`);

  deleteButton.addEventListener("click", () => {
    taskItem.remove();
    taskInput.focus();
  });

  taskItem.append(taskLabel, " ", deleteButton);
  taskList.appendChild(taskItem);

  taskInput.value = "";
  taskInput.focus();
});
