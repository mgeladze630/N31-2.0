const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

const todos = [];

function saveToLocalStorage() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach(todo => {
        const li = document.createElement("li");
        li.textContent = todo.text;
        todoList.appendChild(li);
    });
}

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = todoInput.value.trim();
    if (inputValue === "") return;

    const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false
    };

    todos.push(newTodo);
    saveToLocalStorage();
    renderTodos();

    todoInput.value = "";

// Done & Remove


    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) {
        savedTodos.forEach(t => todos.push(t));
        renderTodos();
    }


    const originalRenderTodos = renderTodos;
    renderTodos = function () {
        todoList.innerHTML = "";

        todos.forEach(todo => {
            const li = document.createElement("li");
            li.textContent = todo.text;

            if (todo.completed) {
                li.style.textDecoration = "line-through";
                li.style.opacity = "0.6";
            }


            const doneBtn = document.createElement("button");
            doneBtn.textContent = "Done";
            doneBtn.style.marginLeft = "10px";

            doneBtn.addEventListener("click", () => {
                todo.completed = !todo.completed;
                saveToLocalStorage();
                renderTodos();
            });


            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.style.marginLeft = "5px";

            removeBtn.addEventListener("click", () => {
                const index = todos.findIndex(t => t.id === todo.id);
                todos.splice(index, 1);
                saveToLocalStorage();
                renderTodos();
            });

            li.appendChild(doneBtn);
            li.appendChild(removeBtn);
            todoList.appendChild(li);
        });
    };

});