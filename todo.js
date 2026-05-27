/* =========================================
FILE: todo.js
========================================= */

/* DOM ELEMENTS */
const taskInput = document.getElementById("taskInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-btn");

/* APPLICATION STATE */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

/* SAVE TASKS */
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

/* DISPLAY TASKS */
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    /* FILTER LOGIC */
    if (currentFilter === "active") {

        filteredTasks = tasks.filter(task => !task.completed);

    }

    else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    /* CREATE TASK ELEMENTS */
    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.classList.add("task-item");

        li.setAttribute("data-id", task.id);

        li.innerHTML = `

            <div class="task-content">

                <input
                    type="checkbox"
                    class="complete-checkbox"
                    ${task.completed ? "checked" : ""}
                >

                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>

            </div>

            <div class="task-buttons">

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}

/* ADD TASK */
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task");

        return;

    }

    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";

}

/* EVENT: ADD TASK */
addTaskBtn.addEventListener("click", addTask);

/* ENTER KEY SUPPORT */
taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});

/* EVENT DELEGATION */
taskList.addEventListener("click", function(event) {

    const taskItem = event.target.closest(".task-item");

    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);

    const task = tasks.find(task => task.id === taskId);

    /* DELETE TASK */
    if (event.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== taskId);

    }

    /* EDIT TASK */
    if (event.target.classList.contains("edit-btn")) {

        const updatedText = prompt("Edit your task", task.text);

        if (updatedText !== null && updatedText.trim() !== "") {

            task.text = updatedText.trim();

        }

    }

    /* COMPLETE TASK */
    if (event.target.classList.contains("complete-checkbox")) {

        task.completed = event.target.checked;

    }

    saveTasks();

    renderTasks();

});

/* FILTER BUTTONS */
filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        document.querySelector(".filter-btn.active")
            .classList.remove("active");

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTasks();

    });

});

/* INITIAL RENDER */
renderTasks();