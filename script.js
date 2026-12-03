const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// قراءة المهام المحفوظة
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// R - Read: عرض المهام
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task}</span>
      <button class="edit" onclick="editTask(${index})">تعديل</button>
      <button class="delete" onclick="deleteTask(${index})">حذف</button>
    `;
    taskList.appendChild(li);
  });
}

// C - Create: إضافة مهمة
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return alert("اكتب مهمة أولاً");
  tasks.push(text);
  taskInput.value = "";
  saveTasks();
  renderTasks();
}

// U - Update: تعديل مهمة
function editTask(index) {
  const newText = prompt("عدّل المهمة:", tasks[index]);
  if (newText !== null && newText.trim() !== "") {
    tasks[index] = newText.trim();
    saveTasks();
    renderTasks();
  }
}

// D - Delete: حذف مهمة
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

renderTasks();