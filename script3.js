document.addEventListener('DOMContentLoaded', () => {
    // --- Pomodoro Timer Logic ---
    const timerDisplay = document.querySelector('.timer-display');
    const pauseList = document.querySelector('.pause-list');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    const motivationMessage = document.querySelector('.motivation-message');

    let timer;
    let isStudying = true;
    let minutes = 25;
    let seconds = 0;

    const motivatingQuotes = [
        "Every minute counts. You've got this!",
        "Stay focused. Your future self will thank you.",
        "A little progress each day adds up to big results.",
        "The best way to get started is to get started.",
        "Don't stop until you're proud."
    ];

    function logPauseTime() {
    const pauseTime = new Date();
    const li = document.createElement('li');
    li.textContent = `Paused at: ${pauseTime.toLocaleTimeString()}`;
    pauseList.appendChild(li);
    }

    function startTimer() {
        if (!timer) {
            timer = setInterval(updateTimer, 1000);
            startBtn.disabled = true;
            pauseBtn.disabled = false;
        }
    }

    function pauseTimer() {
        clearInterval(timer);
        timer = null;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        logPauseTime();
    }

    function resetTimer() {
        pauseTimer();
        isStudying = true;
        minutes = 25;
        seconds = 0;
        updateDisplay();
        motivationMessage.textContent = '';
    }

    function updateTimer() {
        if (minutes === 0 && seconds === 0) {
            // Timer has finished
            clearInterval(timer);
            startBtn.disabled = false;
            if (isStudying) {
                // End of study session, start break
                isStudying = false;
                minutes = 5;
                motivationMessage.textContent = 'Time for a break!';
            } else {
                // End of break, start next study session
                isStudying = true;
                minutes = 25;
                const randomIndex = Math.floor(Math.random() * motivatingQuotes.length);
                motivationMessage.textContent = motivatingQuotes[randomIndex];
            }
            // Automatically restart the timer
            timer = setInterval(updateTimer, 1000);
        } else {
            if (seconds === 0) {
                minutes--;
                seconds = 59;
            } else {
                seconds--;
            }
            updateDisplay();
        }
    }

    function updateDisplay() {
        const displayMinutes = minutes < 10 ? '0' + minutes : minutes;
        const displaySeconds = seconds < 10 ? '0' + seconds : seconds;
        timerDisplay.textContent = `${displayMinutes}:${displaySeconds}`;
    }

    // Event Listeners for controls
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    // Initial state
    pauseBtn.disabled = true;

    // Placeholder for Reminders
    // This is where you would fetch data from your backend and display it
    // For now, it just adds a placeholder message
    const remindersList = document.querySelector('.reminders-list');
    const placeholderMessage = document.createElement('p');
    placeholderMessage.textContent = "No reminders set yet.";
    remindersList.appendChild(placeholderMessage);
});
