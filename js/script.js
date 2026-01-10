// console.log("Hai Moning");

let todo = [];
function addTodo() {
    const taskInput = document.getElementById("taskInput");
    const dateInput = document.getElementById("dateInput");
    

    if (taskInput.value === "" || dateInput.value === "") {
        alert("Masukan tugas dan tanggal!");
        return;
    } 

    const task = taskInput.value;
    const date = dateInput.value;

     todo.push({
        text: task, 
        date: date
    });
        
    clearInput();

    filterTodo();
}

function clearInput() {
    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";
}

function removeTodo() {
    todo = [];
    renderTodo();
}

function filterTodo() {
    const filter = document.getElementById("filter").value;
    const keyword = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let result = [...todo];

    // SEARCH berdasarkan teks
    if (keyword !== "") {
        result = result.filter(item =>
            item.text.toLowerCase().includes(keyword)
        );
    }

    // FILTER / SORT tanggal
    if (filter === "latest") {
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    if (filter === "oldest") {
        result.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    if (filter === "thisMonth") {
        const now = new Date();
        result = result.filter(item => {
            const d = new Date(item.date);
            return (
                d.getMonth() === now.getMonth() &&
                d.getFullYear() === now.getFullYear()
            );
        });
    }

    renderTodo(result);
}
function renderTodo(data = todo) {
    const todoList = document.getElementById("todoList");
    todoList.innerHTML = "";

    data.forEach(function(item){
        const li = document.createElement("li");
        li.innerHTML = `<strong>${item.text}</strong> <span>${item.date}</span>`;
        todoList.appendChild(li);
    });
}
