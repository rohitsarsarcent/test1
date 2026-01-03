// 1. Select the elements we need to interact with
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// 2. Add a listener to the "Add Task" button
addBtn.addEventListener('click', function() {
    // Get the text from the input box
    const taskText = taskInput.value;

    // Check if the input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // 3. Create a new list item (li)
    const li = document.createElement('li');
    li.textContent = taskText;

    // 4. Create a "Delete" button for this task
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    
    // When delete button is clicked, remove the specific task (li)
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
    };

    // 5. Put everything together (add button to li, li to list)
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // 6. Clear the input box for the next task
    taskInput.value = "";
});

// Optional: Allow pressing "Enter" key to add a task too
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addBtn.click();
    }
});
