document.addEventListener('DOMContentLoaded', () => {
    // --- Reminder Modal Logic ---
    const reminderModal = document.getElementById('reminderModal');
    const closeBtn = reminderModal.querySelector('.close-btn');
    const remindersForm = reminderModal.querySelector('.reminder-form');
    const reminderHoursInput = document.getElementById('reminder-hours');
    const remindersList = document.getElementById('reminders-list');
    let currentTaskElement = null;

    // Open the modal
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('reminders-btn')) {
            reminderModal.style.display = 'block';
            currentTaskElement = e.target.closest('.todo-item');
            // Here you would load existing reminders for this task if you had a backend
            loadRemindersForTask(currentTaskElement);
        }
    });

    // Close the modal
    closeBtn.onclick = () => {
        reminderModal.style.display = 'none';
        remindersList.innerHTML = ''; // Clear the list when closing
    }

    // Handle form submission
    remindersForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const hours = reminderHoursInput.value;
        if (hours) {
            alert(`Reminder set for ${hours} hours!`);
            addReminderToPage(hours);
            reminderHoursInput.value = '';
        }
    });

    function addReminderToPage(hours) {
        const li = document.createElement('li');
        li.textContent = `Study for ${hours} hours.`;
        remindersList.appendChild(li);
    }
    
    function loadRemindersForTask(taskElement) {
        // This is a placeholder function. In a real app, you'd fetch data from a database.
        // For demonstration, let's just clear the list.
        remindersList.innerHTML = '';
        console.log("Loading reminders for task...");
    }

    // --- To-Do List Dynamic Generation ---
    const todoContainer = document.querySelector('.todo-container');
    const numTasks = 6; // Initial number of tasks

    function createTodoItems(count) {
        for (let i = 0; i < count; i++) {
            const item = document.createElement('div');
            item.classList.add('todo-item');
            
            item.innerHTML = `
                <input type="checkbox" class="task-checkbox">
                <input type="text" class="task-input" placeholder="Task ${i + 1}">
                <input type="text" class="deadline-input" placeholder="Deadline">
                <button class="reminders-btn">Set Reminders</button>
            `;
            todoContainer.appendChild(item);
        }
    }

    createTodoItems(numTasks);

    // This is where you'd handle checking the boxes and updating your data.
    // For now, it just logs a message to the console.
    todoContainer.addEventListener('change', (e) => {
        if (e.target.classList.contains('task-checkbox')) {
            const taskInput = e.target.nextElementSibling;
            if (e.target.checked) {
                taskInput.style.textDecoration = 'line-through';
                taskInput.style.color = '#888';
            } else {
                taskInput.style.textDecoration = 'none';
                taskInput.style.color = 'inherit';
            }
        }
    });
});