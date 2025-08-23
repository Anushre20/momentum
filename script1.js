document.addEventListener('DOMContentLoaded', () => {
    // === Sign-up Modal Logic ===
    const modal = document.getElementById('signupModal');
    const signInUpBtn = document.getElementById('signInUpBtn');
    const closeBtn = document.querySelector('.close-btn');
    const signupForm = document.getElementById('signupForm');
    const profileImageInput = document.getElementById('profileImage');
    const profilePic = document.querySelector('.profile-pic');
    const fileNameSpan = document.getElementById('file-name');

    // Show the modal
    signInUpBtn.onclick = () => {
        modal.style.display = 'block';
    }

    // Hide the modal
    closeBtn.onclick = () => {
        modal.style.display = 'none';
    }

    // Hide the modal when clicking outside of it
    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }

    // Update file input label
    profileImageInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            profilePic.src = e.target.result;
        }
        reader.readAsDataURL(file);
        fileNameSpan.textContent = file.name;
    } else {
        fileNameSpan.textContent = 'Upload Profile Image';
    }
});

    // Handle form submission (placeholder)
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Sign-up form submitted! (Backend functionality not yet implemented)');
        modal.style.display = 'none';
    });


    // === Dropdown Population Logic ===
    function populateDropdowns(startDate) {
        const selectMonth = document.getElementById('month-select');
        const selectYear = document.getElementById('year-select');
        const now = new Date();
        const startYear = startDate.getFullYear();

        // Populate years
        for (let year = startYear; year <= now.getFullYear(); year++) {
            let option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            selectYear.appendChild(option);
        }

        // Populate months
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        for (let i = 0; i < months.length; i++) {
            let option = document.createElement('option');
            option.value = i + 1;
            option.textContent = months[i];
            selectMonth.appendChild(option);
        }
    }

    // Use a placeholder start date (e.g., the current date)
    // You would replace this with the user's actual sign-up date from a database
    const userSignupDate = new Date();
    populateDropdowns(userSignupDate);

    // Placeholder for graph image updates
    // When you have a backend, you'll update the `src` attributes of the graph images
    // For now, they're empty.
    const updateGraphs = () => {
        const selectedMonth = document.getElementById('month-select').value;
        const selectedYear = document.getElementById('year-select').value;
        console.log(`User wants to see data for ${selectedMonth}/${selectedYear}`);
        
        // This is where you would make a request to your backend to get graph images
        // document.getElementById('lineChart').src = `/api/graphs/line-chart?month=${selectedMonth}&year=${selectedYear}`;
    };

    document.getElementById('month-select').addEventListener('change', updateGraphs);
    document.getElementById('year-select').addEventListener('change', updateGraphs);
});
