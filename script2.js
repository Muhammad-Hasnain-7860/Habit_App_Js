// code start 
let progressBar = document.querySelector("#progressBar");
let addTaskBtn = document.querySelector("#addTaskBtn");
let taskInp = document.querySelector("#taskInput");
let progressText = document.querySelector("#progressText");
let deleteAll = document.querySelector("#deleteAllBtn");
let searchInp = document.querySelector("#searchInput")
let tasksContainer = document.querySelector("#tasksContainer");
let filterTask = document.querySelector("#filterSelect");
let sortSelect = document.querySelector("#sortSelect");
// arrays 
let tasks = [];
let completeTask = [];
let inCompleteTask = [];


// OOP  ya desing kar raha ha ka hamra 
class CreateTask {
    constructor(name, complete, date) {
        this.name = name;
        this.complete = complete;
        this.date = date;
        tasks.push(this);
    }

    markTask() {
        this.complete = !this.complete;
        currentProgress();
        saveToLocalStorage();
    }
}

function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function loadLocalStorage() {
    let data = JSON.parse(localStorage.getItem("tasks") || "[]");


    if (data !== null) {
        data.forEach(task => {
            new CreateTask(task.name, task.complete, task.date);
        })
    }

    renderTasks();
    currentProgress();

}

loadLocalStorage();

function currentProgress() {
    completeTask = [];
    inCompleteTask = [];

    tasks.forEach((task) => {
        if (task.complete === true) {
            completeTask.push(task);
        } else {
            inCompleteTask.push(task);
        }
    });

    let progress = tasks.length > 0 ? (completeTask.length / tasks.length) * 100 : 0;

    progressBar.classList.remove("bg-green-500", "bg-blue-500", "bg-yellow-500", "bg-red-500");

    if (progress <= 35) {
        progressBar.classList.add("bg-red-500");
    } else if (progress <= 50) {
        progressBar.classList.add("bg-yellow-500");
    } else if (progress <= 75) {
        progressBar.classList.add("bg-blue-500");
    } else {
        progressBar.classList.add("bg-green-500");
    }

    progressText.textContent = progress.toFixed(0) + "% complete";

    progressBar.style.width = progress + "%";

}

let today = new Date();
let month = today.getMonth() + 1;
let day = today.getDate();
let year = today.getFullYear();

today = `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;

let lastDate = localStorage.getItem("lastDate");

tasks.forEach((task) => {
    if (lastDate !== today) {
        task.complete = false;
    }

});

localStorage.setItem("lastDate", today);


function renderTasks(tasklist = tasks) {
    tasksContainer.innerHTML = "";

    tasklist.forEach((task) => {
        // Outer container
        let taskDiv = document.createElement("div");
        taskDiv.className = "flex items-center justify-between p-3 border rounded-xl bg-gray-50 mb-2";

        // Left: Toggle + Task name
        let leftDiv = document.createElement("div");
        leftDiv.className = "flex items-center gap-3";

        // Toggle button (HTML + Tailwind)
        let toggleBtn = document.createElement("div");
        toggleBtn.className = `w-10 h-5 rounded-full cursor-pointer flex items-center p-1 transition-all duration-500 ease-in-out 
            ${task.complete ? "bg-green-500 justify-end" : "bg-gray-300 justify-start"}`;

        let toggleCircle = document.createElement("div");
        toggleCircle.className = "w-4 h-4 bg-white rounded-full shadow-md";

        toggleBtn.appendChild(toggleCircle);
        leftDiv.appendChild(toggleBtn);

        // Task name
        let taskName = document.createElement("span");
        taskName.className = "task-name text-gray-700";
        taskName.innerText = task.name;
        leftDiv.appendChild(taskName);

        // Right: Buttons
        let rightDiv = document.createElement("div");
        rightDiv.className = "flex gap-2";

        let editBtn = document.createElement("button");
        editBtn.className = "px-2 py-1 bg-yellow-500 text-white rounded";
        editBtn.innerText = "Edit";

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "px-2 py-1 bg-red-500 text-white rounded";
        deleteBtn.innerText = "Delete";

        rightDiv.appendChild(editBtn);
        rightDiv.appendChild(deleteBtn);

        // Append left and right to taskDiv
        taskDiv.appendChild(leftDiv);
        taskDiv.appendChild(rightDiv);

        // Append taskDiv to container
        tasksContainer.appendChild(taskDiv);

        // ya kam chatgpt sa karwaya ha 109 sa 155 tak 

        // Event listeners placeholders (logic tum likhoge)
        toggleBtn.addEventListener("click", () => {
            task.markTask();
            renderTasks();
        });

        editBtn.addEventListener("click", () => {
            let newName = prompt("Edit Task", task.name);
            if (newName !== null && newName !== "") {
                task.name = newName;
                renderTasks();
                saveToLocalStorage();
            }
        });

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t !== task)
            saveToLocalStorage();
            renderTasks();
            currentProgress();
        });
    });
}

// events listener 
addTaskBtn.addEventListener('click', () => {
    let inpVal = taskInp.value.trim();
    if (inpVal !== "") {
        let userTask = new CreateTask(inpVal, false, today);
        renderTasks();
        saveToLocalStorage();
        currentProgress()
        taskInp.value = "";
    }
});

deleteAll.addEventListener("click", () => {
    if (tasks.length === 0) {
        alert("No Task , Plz Task Add");
    } else if (confirm("Sure All task Deleted")) {
        tasks = [];
        saveToLocalStorage();
        renderTasks();
        currentProgress();
    }
});

searchInp.addEventListener("input", () => {
    let filterTasks = tasks.filter(task =>
        task.name.toLowerCase().includes(searchInp.value.trim().toLowerCase())
    );

    if (tasks.length === 0) {

    }

    if (filterTasks.length <= 0) {
        tasksContainer.innerHTML = "";
        let h2 = document.createElement("h2");
        h2.textContent = "Not Found";
        h2.className = "text-2xl text-center text-red-500";
        tasksContainer.appendChild(h2);
    } else {
        renderTasks(filterTasks);
    }


    if (tasks.length === 0) {
        return renderTasks()
    }

});

filterTask.addEventListener("change", (evt) => {
    let selectTask = evt.target.value;

    if (selectTask === "complete") {
        if (completeTask.length === 0) {
            tasksContainer.innerHTML = "";
            let h2 = document.createElement("h2");
            h2.textContent = "Not Complete Task";
            h2.className = "text-2xl text-center text-red-500";
            tasksContainer.appendChild(h2);
        } else {
             renderTasks(completeTask);
        }

    }

    if (selectTask === "incomplete") {
        if (inCompleteTask.length === 0) {
            tasksContainer.innerHTML = "";
            let h2 = document.createElement("h2");
            h2.textContent = "Not InComplete Task";
            h2.className = "text-2xl text-center text-red-500";
            tasksContainer.appendChild(h2);
        } else {
            renderTasks(inCompleteTask);
        }
    }

    if(selectTask === "all") {
        tasksContainer.innerHTML = "";
        renderTasks();
    }

});


sortSelect.addEventListener("change" , (evt)=> {
    let selectSort = evt.target.value;

    if(selectSort === "a-z") {
        tasks.sort((a,b) => a.name.localeCompare(b.name));
        renderTasks(tasks);
    } else if(selectSort === "z-a") {
        tasks.sort((a,b) => b.name.localeCompare(a.name));
        renderTasks(tasks);
    }
            
    
})