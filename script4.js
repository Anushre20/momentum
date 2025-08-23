document.addEventListener('DOMContentLoaded', () => {
    // --- Badges Logic (Placeholder) ---
    const badgesContainer = document.getElementById('badges-container');
    const badgeNames = [
        "January Star", "February Ace", "March Master", "April Achiever",
        "May MVP", "June Champion", "July Genius", "August Ace",
        "September Success", "October Overcomer", "November Novice", "December Dynamo"
    ];

    function renderBadges() {
        badgesContainer.innerHTML = ''; // Clear previous badges
        badgeNames.forEach(name => {
            const badgeElement = document.createElement('div');
            badgeElement.classList.add('badge');
            badgeElement.innerHTML = `
                <div class="badge-image"></div>
                <div class="badge-name">${name}</div>
            `;
            badgesContainer.appendChild(badgeElement);
        });
    }

    renderBadges();

    // --- Calendar Logic ---
    const currentMonthYear = document.getElementById('currentMonthYear');
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');
    const calendarGrid = document.querySelector('.calendar-grid');

    let currentDate = new Date();
    // Assuming the user signs up on the current date, we'll start the calendar there
    const userSignupDate = new Date();

    function renderCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // Display current month and year
        const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(currentDate);
        currentMonthYear.textContent = `${monthName} ${year}`;

        // Get the first day of the month and number of days in the month
        const firstDayOfMonth = (new Date(year, month, 1).getDay() + 6) % 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Clear previous dates
        const dateElements = calendarGrid.querySelectorAll('.calendar-date');
        dateElements.forEach(el => el.remove());

        // Add blank spaces for the days before the 1st
        for (let i = 0; i < firstDayOfMonth; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.classList.add('calendar-date');
            calendarGrid.appendChild(emptyCell);
        }

        // Add dates to the calendar
        for (let i = 1; i <= daysInMonth; i++) {
            const dateCell = document.createElement('div');
            dateCell.classList.add('calendar-date');
            dateCell.textContent = i;

            // This is where you would check for "active" days from your backend data
            // For now, let's just highlight the current date for demonstration
            const today = new Date();
            if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                dateCell.classList.add('active');
            }

            calendarGrid.appendChild(dateCell);
        }
    }

    // Navigation buttons
    prevBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    nextBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();
});
