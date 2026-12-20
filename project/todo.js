document.addEventListener("DOMContentLoaded", () => {
  
  
  

  const todoForm = document.getElementById("todoForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  const filterTasks = document.getElementById("filterTasks");

  const totalTasks = document.getElementById("totalTasks");
  const completedTasks = document.getElementById("completedTasks");
  const pendingTasks = document.getElementById("pendingTasks");

  const progressText = document.getElementById("progressText");
  const progressBar = document.getElementById("progressBar");
  const progressContainer = document.querySelector(".progress");

  const taskCount = document.getElementById("taskCount");
  const clearCompleted = document.getElementById("clearCompleted");

  
  
  

  let tasks = [];

  try {
    const savedTasks = JSON.parse(localStorage.getItem("birukTasks"));

    if (Array.isArray(savedTasks)) {
      tasks = savedTasks.filter(
        (task) =>
          task &&
          typeof task.id === "string" &&
          typeof task.text === "string" &&
          typeof task.completed === "boolean",
      );
    }
  } catch (error) {
    console.error("Could not load saved tasks:", error);
    tasks = [];
  }

  
  
  

  function saveTasks() {
    try {
      localStorage.setItem("birukTasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Could not save tasks:", error);
      alert("Your tasks could not be saved in this browser.");
    }
  }

  
  
  

  function generateTaskId() {
    if (crypto.randomUUID) {
      return crypto.randomUUID();
    }

    return Date.now().toString() + Math.random().toString(36).slice(2);
  }

  
  
  

  function updateStatistics() {
    const total = tasks.length;

    const completed = tasks.filter((task) => task.completed).length;

    const pending = total - completed;

    
    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    
    progressText.textContent = `${percentage}%`;
    progressBar.style.width = `${percentage}%`;

    progressContainer.setAttribute("aria-valuenow", percentage);

    
    taskCount.textContent = `${pending} ${pending === 1 ? "task" : "tasks"} remaining`;

    
    clearCompleted.disabled = completed === 0;
  }

  
  
  

  function showEmptyMessage(message) {
    taskList.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-clipboard-check"></i>
        <h5>No Tasks Found</h5>
        <p>${message}</p>
      </div>
    `;
  }

  
  
  

  function displayTasks() {
    const filter = filterTasks.value;

    let filteredTasks = tasks;

    
    if (filter === "completed") {
      filteredTasks = tasks.filter((task) => task.completed);
    }

    
    if (filter === "pending") {
      filteredTasks = tasks.filter((task) => !task.completed);
    }

    
    taskList.innerHTML = "";

    
    if (filteredTasks.length === 0) {
      let message = "Add your first task to get started.";

      if (filter === "completed") {
        message = "You have no completed tasks yet.";
      }

      if (filter === "pending") {
        message = "Great! You have no pending tasks.";
      }

      showEmptyMessage(message);
      updateStatistics();
      return;
    }

    
    filteredTasks.forEach((task) => {
      const taskElement = document.createElement("div");

      taskElement.className = task.completed
        ? "task-item completed"
        : "task-item";

      
      const checkbox = document.createElement("input");

      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.completed;
      checkbox.dataset.id = task.id;
      checkbox.setAttribute("aria-label", "Mark task as complete");

      
      const taskText = document.createElement("span");

      taskText.className = "task-text";
      taskText.textContent = task.text;

      
      const actions = document.createElement("div");

      actions.className = "task-actions";

      
      const completeButton = document.createElement("button");

      completeButton.type = "button";
      completeButton.className = "complete-task-btn";
      completeButton.dataset.action = "toggle";
      completeButton.dataset.id = task.id;

      if (task.completed) {
        completeButton.innerHTML = `
          <i class="bi bi-arrow-counterclockwise"></i>
          Undo
        `;

        completeButton.title = "Mark as pending";
      } else {
        completeButton.innerHTML = `
          <i class="bi bi-check-circle"></i>
          Complete
        `;

        completeButton.title = "Complete task";
      }

      
      const editButton = document.createElement("button");

      editButton.type = "button";
      editButton.className = "edit-task-btn";
      editButton.dataset.action = "edit";
      editButton.dataset.id = task.id;

      editButton.innerHTML = `
        <i class="bi bi-pencil-square"></i>
        Edit
      `;

      editButton.title = "Edit task";

      
      const deleteButton = document.createElement("button");

      deleteButton.type = "button";
      deleteButton.className = "delete-task-btn";
      deleteButton.dataset.action = "delete";
      deleteButton.dataset.id = task.id;

      deleteButton.innerHTML = `
        <i class="bi bi-trash"></i>
        Remove
      `;

      deleteButton.title = "Remove task";

      
      actions.appendChild(completeButton);
      actions.appendChild(editButton);
      actions.appendChild(deleteButton);

      
      taskElement.appendChild(checkbox);
      taskElement.appendChild(taskText);
      taskElement.appendChild(actions);

      
      taskList.appendChild(taskElement);
    });

    
    updateStatistics();
  }

  
  
  

  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
      alert("Please enter a task.");
      taskInput.focus();
      return;
    }

    const newTask = {
      id: generateTaskId(),
      text: text,
      completed: false,
    };

    tasks.push(newTask);

    
    saveTasks();

    
    taskInput.value = "";

    
    filterTasks.value = "all";

    
    displayTasks();

    taskInput.focus();
  });

  
  
  

  taskList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    
    if (!button) {
      return;
    }

    const action = button.dataset.action;
    const id = button.dataset.id;

    const task = tasks.find((item) => item.id === id);

    if (!task) {
      return;
    }

    
    
    

    if (action === "toggle") {
      task.completed = !task.completed;

      saveTasks();
      displayTasks();

      return;
    }

    
    
    

    if (action === "edit") {
      const updatedText = prompt("Edit your task:", task.text);

      
      if (updatedText === null) {
        return;
      }

      const newText = updatedText.trim();

      if (newText === "") {
        alert("Task cannot be empty.");
        return;
      }

      
      task.text = newText;

      saveTasks();
      displayTasks();

      return;
    }

    
    
    

    if (action === "delete") {
      const confirmDelete = confirm(
        `Are you sure you want to remove "${task.text}"?`,
      );

      if (!confirmDelete) {
        return;
      }

      tasks = tasks.filter((item) => item.id !== id);

      saveTasks();
      displayTasks();

      return;
    }
  });

  
  
  

  taskList.addEventListener("change", (event) => {
    
    if (!event.target.matches(".task-checkbox")) {
      return;
    }

    const id = event.target.dataset.id;

    const task = tasks.find((item) => item.id === id);

    if (!task) {
      return;
    }

    task.completed = event.target.checked;

    saveTasks();
    displayTasks();
  });

  
  
  

  filterTasks.addEventListener("change", () => {
    displayTasks();
  });

  
  
  

  clearCompleted.addEventListener("click", () => {
    const completed = tasks.filter((task) => task.completed);

    if (completed.length === 0) {
      return;
    }

    const confirmClear = confirm(
      `Remove all ${completed.length} completed tasks?`,
    );

    if (!confirmClear) {
      return;
    }

    tasks = tasks.filter((task) => !task.completed);

    saveTasks();
    displayTasks();
  });

  
  
  

  displayTasks();
});
