/* =================================
   TASK MANAGER
================================= */


/* =================================
   GET HTML ELEMENTS
================================= */

const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");

const errorMessage = document.getElementById("errorMessage");

const totalTasks = document.getElementById("totalTasks");

const pendingTasks = document.getElementById("pendingTasks");

const completedTasks = document.getElementById("completedTasks");

const taskCount = document.getElementById("taskCount");

const currentDate = document.getElementById("currentDate");

const searchInput = document.getElementById("searchInput");

const clearCompleted = document.getElementById("clearCompleted");

const themeToggle = document.getElementById("themeToggle");

const filterButtons = document.querySelectorAll(".filter-btn");


/* =================================
   TASK DATA
================================= */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


/* =================================
   DISPLAY DATE
================================= */

const today = new Date();

currentDate.textContent = today.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
});


/* =================================
   ADD TASK
================================= */

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();


    if (taskText === "") {

        errorMessage.textContent = "Please enter a task.";

        taskInput.focus();

        return;
    }


    errorMessage.textContent = "";


    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);


    saveTasks();

    renderTasks();


    taskInput.value = "";

    taskInput.focus();

});


/* =================================
   SAVE TASKS
================================= */

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


/* =================================
   RENDER TASKS
================================= */

function renderTasks() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();


    // Remove existing task elements

    const existingTasks =
        taskList.querySelectorAll(".task-item");


    existingTasks.forEach(function(item) {

        item.remove();

    });


    // Filter tasks

    let filteredTasks = tasks.filter(function(task) {

        const matchesSearch =
            task.text.toLowerCase().includes(searchText);


        if (currentFilter === "pending") {

            return !task.completed && matchesSearch;

        }


        if (currentFilter === "completed") {

            return task.completed && matchesSearch;

        }


        return matchesSearch;

    });


    // Empty state

    if (filteredTasks.length === 0) {

        emptyMessage.style.display = "block";


        if (tasks.length === 0) {

            emptyMessage.querySelector("h3").textContent =
                "No tasks yet";

            emptyMessage.querySelector("p").textContent =
                "Add your first task to get started!";

        }

        else if (searchText !== "") {

            emptyMessage.querySelector("h3").textContent =
                "No matching tasks";

            emptyMessage.querySelector("p").textContent =
                "Try searching for another task.";

        }

        else {

            emptyMessage.querySelector("h3").textContent =
                "No tasks here";

            emptyMessage.querySelector("p").textContent =
                "Try another filter.";

        }

    }

    else {

        emptyMessage.style.display = "none";

    }


    // Create task elements

    filteredTasks.forEach(function(task) {

        const taskItem =
            document.createElement("div");


        taskItem.classList.add("task-item");


        if (task.completed) {

            taskItem.classList.add("completed-task");

        }


        // Left section

        const taskLeft =
            document.createElement("div");


        taskLeft.classList.add("task-left");


        // Check button

        const checkButton =
            document.createElement("button");


        checkButton.classList.add("check-btn");


        checkButton.setAttribute(
            "aria-label",
            "Mark task as completed"
        );


        if (task.completed) {

            checkButton.classList.add("completed");

            checkButton.textContent = "✓";

        }


        // Task text

        const taskText =
            document.createElement("span");


        taskText.classList.add("task-text");


        taskText.textContent = task.text;


        // Delete button

        const deleteButton =
            document.createElement("button");


        deleteButton.classList.add("delete-btn");


        deleteButton.textContent = "🗑️";


        deleteButton.setAttribute(
            "aria-label",
            "Delete task"
        );


        // Complete task

        checkButton.addEventListener(
            "click",
            function() {

                task.completed = !task.completed;

                saveTasks();

                renderTasks();

            }
        );


        // Delete task

        deleteButton.addEventListener(
            "click",
            function() {

                tasks = tasks.filter(function(item) {

                    return item.id !== task.id;

                });


                saveTasks();

                renderTasks();

            }
        );


        // Build task

        taskLeft.appendChild(checkButton);

        taskLeft.appendChild(taskText);


        taskItem.appendChild(taskLeft);

        taskItem.appendChild(deleteButton);


        taskList.appendChild(taskItem);

    });


    updateStatistics();

}


/* =================================
   UPDATE STATISTICS
================================= */

function updateStatistics() {

    const total = tasks.length;


    const completed =
        tasks.filter(function(task) {

            return task.completed;

        }).length;


    const pending = total - completed;


    totalTasks.textContent = total;

    pendingTasks.textContent = pending;

    completedTasks.textContent = completed;


    if (total === 1) {

        taskCount.textContent = "1 task";

    }

    else {

        taskCount.textContent = total + " tasks";

    }

}


/* =================================
   SEARCH TASKS
================================= */

searchInput.addEventListener(
    "input",
    function() {

        renderTasks();

    }
);


/* =================================
   FILTER TASKS
================================= */

filterButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            filterButtons.forEach(function(btn) {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            currentFilter =
                button.getAttribute("data-filter");


            renderTasks();

        }
    );

});


/* =================================
   CLEAR COMPLETED TASKS
================================= */

clearCompleted.addEventListener(
    "click",
    function() {

        const hasCompletedTasks =
            tasks.some(function(task) {

                return task.completed;

            });


        if (!hasCompletedTasks) {

            return;

        }


        tasks = tasks.filter(function(task) {

            return !task.completed;

        });


        saveTasks();

        renderTasks();

    }
);


/* =================================
   DARK MODE
================================= */

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀️";

}


themeToggle.addEventListener(
    "click",
    function() {

        document.body.classList.toggle("dark-mode");


        const darkMode =
            document.body.classList.contains("dark-mode");


        if (darkMode) {

            themeToggle.textContent = "☀️";

            localStorage.setItem("theme", "dark");

        }

        else {

            themeToggle.textContent = "🌙";

            localStorage.setItem("theme", "light");

        }

    }
);


/* =================================
   INITIAL DISPLAY
================================= */

renderTasks();