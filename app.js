const taskInput = document.querySelector("#task-input");
const inputButton = document.querySelector("#input-button");
const taskList = document.querySelector("#task-list");

inputButton.addEventListener("click", addTask);

function addTask(e) {
    if (taskInput.value === "") {
        alert('Scrivi qualcosa prima di aggiungere un task');
        return;
    }

    const li = document.createElement("li");
    li.className = 'task';

    const taskText = document.createElement("span");
    taskText.textContent = taskInput.value;

    const deleteLink = document.createElement("a");
    deleteLink.className = 'delete-todo';
    deleteLink.innerHTML = '<h3>x</h3>';

    li.appendChild(taskText);
    li.appendChild(deleteLink);
    taskList.appendChild(li);

    taskInput.value = "";
    e.preventDefault();
}

// Eliminazione task con animazione + messaggio
taskList.addEventListener("click", function(e) {
    if (e.target.closest(".delete-todo")) {
        const li = e.target.closest("li");

        // Aggiunge una classe di animazione
        li.classList.add("fade-out");

        // Dopo 300ms rimuove il task
        setTimeout(() => {
            li.remove();
            showMessage("Task eliminato ✅");
        }, 300);
    }
});

// Funzione per mostrare un messaggio temporaneo
function showMessage(msg) {
    const message = document.createElement("div");
    message.textContent = msg;
    message.className = "task-message";
    document.body.appendChild(message);

    setTimeout(() => {
        message.classList.add("fade-out");
    }, 1500);

    setTimeout(() => {
        message.remove();
    }, 2000);
}
