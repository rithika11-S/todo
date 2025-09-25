function addTask() {
  const input = document.getElementById("taskInput");
  const mood = document.getElementById("moodSelect").value;
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }
  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${mood} ${taskText}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function toggleComplete(taskElement) {
  taskElement.parentElement.classList.toggle("completed");
}

function deleteTask(buttonElement) {
  buttonElement.parentElement.remove();
}
