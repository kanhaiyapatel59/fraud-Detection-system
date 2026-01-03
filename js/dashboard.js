document.addEventListener('DOMContentLoaded', function() {
    // Initialize charts
    initCharts();
    
    // User menu dropdown
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            // In a real app, this would toggle a dropdown menu
            alert('User menu would open here');
        });
    }
    
    // Notifications dropdown
    const notifications = document.querySelector('.notifications');
    if (notifications) {
        notifications.addEventListener('click', function() {
            // In a real app, this would toggle a notifications dropdown
            alert('Notifications would open here');
        });
    }
    
    // Table row actions
    document.querySelectorAll('.alerts-table tbody tr').forEach(row => {
        row.addEventListener('click', function(e) {
            // Don't trigger if clicking on action buttons
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'I') {
                return;
            }
            
            // In a real app, this would open a detailed view
            const transactionId = this.cells[0].textContent;
            alert(`Viewing details for transaction ${transactionId}`);
        });
    });
});

function initCharts() {
    // Fraud Type Chart (Doughnut)
    const fraudTypeCtx = document.getElementById('fraudTypeChart').getContext('2d');
    const fraudTypeChart = new Chart(fraudTypeCtx, {
        type: 'doughnut',
        data: {
            labels: ['Card Fraud', 'Account Takeover', 'Phishing', 'Identity Theft', 'Money Laundering'],
            datasets: [{
                data: [35, 25, 20, 15, 5],
                backgroundColor: [
                    '#4361ee',
                    '#3f37c9',
                    '#4cc9f0',
                    '#f72585',
                    '#f8961e'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',
                }
            },
            cutout: '70%'
        }
    });
    
    // Monthly Trend Chart (Line)
    const monthlyTrendCtx = document.getElementById('monthlyTrendChart').getContext('2d');
    const monthlyTrendChart = new Chart(monthlyTrendCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Fraud Cases',
                data: [12, 19, 15, 22, 18, 24, 17],
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                borderColor: '#4361ee',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}