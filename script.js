const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let editTodo = null;

// Function to add to do
const addTodo = () => {
    const inputText = inputBox.value.trim();
    if (inputText.length <= 0) {
        alert("You must write something in your to do");
        return false;
    }

    if (addBtn.value === "Edit") {
        // Find the list item and update its text
        const items = document.querySelectorAll('li p');
        items.forEach(item => {
            if (item.innerHTML === editTodo) {
                item.innerHTML = inputText;
            }
        });
        editLocalTodos();
        addBtn.value = "Add";
        inputBox.value = "";
    } else{

    //Creating p tag
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerHTML = inputText;
    li.appendChild(p);

    //Creating Edit button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "editBtn");
    li.appendChild(editBtn);

     //Creating Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
    inputBox.value = "";

    saveLocalTodos(inputText);
    }
};

// Function to update : (Edit/Delete) to do
const updateTodo = (e) => {
    if (e.target.innerHTML === "Remove") {
        const todoItem = e.target.parentElement;
        todoList.removeChild(todoItem);
        deleteLocalTodos(todoItem); 
    }

    if (e.target.innerHTML === "Edit") {
        const originalText = e.target.previousElementSibling.innerHTML;
        inputBox.value = originalText;
        inputBox.focus();
        addBtn.value = "Edit";
        // Store the original text in the global editTodo variable
        editTodo = originalText;
    }
};

// Function to save local todos
const saveLocalTodos = (todo) =>{
    let todos = [];
    if (localStorage.getItem("todos") === null ){
       todos = [];
    }
    else{
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Function to get local todos
const getLocalTodos = () =>{
    let todos;
    if (localStorage.getItem("todos") === null ){
       todos = [];
    }
    else{
        todos = JSON.parse(localStorage.getItem("todos"));
        todos.forEach(todo => {

    //Creating p tag
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerHTML = todo;
    li.appendChild(p);

    //Creating Edit button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "editBtn");
    li.appendChild(editBtn);

     //Creating Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
    
        })
    }
}

// Function to delete local todos
const deleteLocalTodos = (todo) => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
    }
    const todoText = todo.children[0].innerHTML;
    const todoIndex = todos.indexOf(todoText);
    todos.splice(todoIndex, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
};

const editLocalTodos = () => {
    let todos = JSON.parse(localStorage.getItem("todos"));
    // Use the global editTodo variable, which now holds the original text
    const todoIndex = todos.indexOf(editTodo);
    if (todoIndex > -1) {
        todos[todoIndex] = inputBox.value;
        localStorage.setItem("todos", JSON.stringify(todos));
    }
};

addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', updateTodo);

// This is the code that loads your to-do list on page refresh
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem("todos")) {
        getLocalTodos();
    }
});