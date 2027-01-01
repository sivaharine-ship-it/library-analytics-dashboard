// HTML-ல் எந்த கேன்வாஸ் (Canvas ID) இருக்கிறதோ, அதை மட்டும் தானாகக் கண்டறிந்து சார்ட் ரன் ஆகும்.
document.addEventListener("DOMContentLoaded", function () {

    // 1. Weekly Circulation Chart (index.html)
    const circCanvas = document.getElementById('circulationChart');
    if (circCanvas) {
        new Chart(circCanvas.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                datasets: [{
                    label: 'Books Issued',
                    data: [65, 85, 120, 95, 142, 45],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.3
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 2. Popular Genres Chart (index.html)
    const genreCanvas = document.getElementById('genreChart');
    if (genreCanvas) {
        new Chart(genreCanvas.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Technology', 'Fiction', 'Management', 'History'],
                datasets: [{
                    data: [40, 25, 20, 15],
                    backgroundColor: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 3. Most Borrowed Books Chart (books.html)
    const booksCanvas = document.getElementById('booksChart');
    if (booksCanvas) {
        new Chart(booksCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Algorithms', 'Atomic Habits', 'Python', 'The Lean Startup', 'Cybersecurity 101'],
                datasets: [{
                    label: 'Times Issued',
                    data: [145, 120, 98, 85, 74],
                    backgroundColor: '#3b82f6'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 4. Department Chart (students.html)
    const deptCanvas = document.getElementById('deptChart');
    if (deptCanvas) {
        new Chart(deptCanvas.getContext('2d'), {
            type: 'polarArea',
            data: {
                labels: ['CSE', 'ECE', 'IT', 'EEE', 'Mechanical'],
                datasets: [{ data: [450, 300, 380, 210, 150], backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#64748b'] }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 5. Peak Hours Chart (students.html)
    const hoursCanvas = document.getElementById('hoursChart');
    if (hoursCanvas) {
        new Chart(hoursCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['8 AM - 10 AM', '10 AM - 12 PM', '12 PM - 2 PM', '2 PM - 4 PM', '4 PM - 6 PM'],
                datasets: [{ label: 'Average Students', data: [40, 110, 180, 95, 220], backgroundColor: '#a855f7' }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 6. Category Radar Chart (categories.html)
    const radarCanvas = document.getElementById('categoryRadarChart');
    if (radarCanvas) {
        new Chart(radarCanvas.getContext('2d'), {
            type: 'radar',
            data: {
                labels: ['Computer Science', 'Mathematics', 'Fiction', 'Biography', 'History', 'Physics'],
                datasets: [{
                    label: 'Number of Books Available',
                    data: [1200, 600, 850, 400, 300, 550],
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: '#3b82f6',
                    borderWidth: 2
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }
});