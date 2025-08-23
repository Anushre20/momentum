document.addEventListener('DOMContentLoaded', () => {
    // --- Reminder Modal Logic ---
    const reminderModal = document.getElementById('reminderModal');
    const closeBtn = reminderModal.querySelector('.close-btn');
    const remindersForm = reminderModal.querySelector('.reminder-form');
    const remindersList = document.getElementById('reminders-list');
    let currentTaskElement = null;

    // Open the modal
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('reminders-btn')) {
            reminderModal.style.display = 'block';
            currentTaskElement = e.target.closest('.todo-item');
            // This is where we will eventually load reminders from the backend
            remindersList.innerHTML = '';
            console.log("Loading reminders for task...");
        }
    });

    // Close the modal
    closeBtn.onclick = () => {
        reminderModal.style.display = 'none';
        remindersList.innerHTML = ''; // Clear the list when closing
    }

    // Handle form submission and set the alarm
    remindersForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const reminderDateInput = document.getElementById('reminder-date');
        const reminderTimeInput = document.getElementById('reminder-time');

        const reminderDate = reminderDateInput.value;
        const reminderTime = reminderTimeInput.value;
        
        // Find the task title from the parent element
        const taskInput = currentTaskElement.querySelector('.task-input').value || currentTaskElement.querySelector('.task-input').placeholder;
        
        if (reminderDate && reminderTime) {
            const reminderDateTime = new Date(`${reminderDate}T${reminderTime}`);
            const now = new Date();
            const timeUntilReminder = reminderDateTime.getTime() - now.getTime();
            
            if (timeUntilReminder > 0) {
                // Set a timeout to trigger a notification at the scheduled time
                setTimeout(() => {
                    alert(`Reminder: It's time to work on "${taskInput}"!`);
                }, timeUntilReminder);
                
                // Display the reminder text on the page
                const li = document.createElement('li');
                li.textContent = `Reminds on ${reminderDate} at ${reminderTime}`;
                remindersList.appendChild(li);

                alert('Reminder set successfully! You will be notified at the specified time.');
                reminderModal.style.display = 'none';

            } else {
                alert('Please select a future date and time.');
            }
        } else {
            alert('Please fill out all fields.');
        }
    });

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
                <input type="date" class="deadline-input">
                <div class="reminders-container">
                    <button class="reminders-btn">Set Reminders</button>
                </div>
            `;
            todoContainer.appendChild(item);
        }
    }

    createTodoItems(numTasks);

    // This handles the checkbox and visual feedback
    todoContainer.addEventListener('change', (e) => {
    if (e.target.classList.contains('task-checkbox')) {
        // The task input is now the element *after* the checkbox in the HTML structure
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
