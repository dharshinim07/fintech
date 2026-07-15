// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initCharts();
    initDarkMode();
    updateLiveData();
    setInterval(updateLiveData, 5000); // Update every 5 seconds
});

// Navigation Setup
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const sectionId = this.getAttribute('data-section');
            
            // Remove active class from all nav items and sections
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked nav item and corresponding section
            this.classList.add('active');
            const activeSection = document.getElementById(sectionId);
            if (activeSection) {
                activeSection.classList.add('active');
                // Update page title
                const pageTitle = document.querySelector('.page-title');
                const titles = {
                    'dashboard': 'Dashboard',
                    'portfolio': 'Your Portfolio',
                    'markets': 'Market Data',
                    'transactions': 'Transaction History',
                    'accounts': 'My Accounts',
                    'settings': 'Settings'
                };
                pageTitle.textContent = titles[sectionId] || 'Dashboard';
            }
        });
    });
}

// Chart Initialization
function initCharts() {
    // Portfolio Performance Chart
    const ctx1 = document.getElementById('performanceChart');
    if (ctx1) {
        new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Portfolio Value',
                    data: [75000, 78000, 82000, 79500, 85000, 88000, 89250],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        labels: {
                            color: '#cbd5e1',
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: {
                            color: 'rgba(71, 85, 105, 0.2)'
                        },
                        ticks: {
                            color: '#cbd5e1',
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(71, 85, 105, 0.2)'
                        },
                        ticks: {
                            color: '#cbd5e1'
                        }
                    }
                }
            }
        });
    }

    // Asset Allocation Chart
    const ctx2 = document.getElementById('allocationChart');
    if (ctx2) {
        new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: ['Stocks', 'ETFs', 'Bonds', 'Cash', 'Crypto'],
                datasets: [{
                    data: [35, 30, 20, 10, 5],
                    backgroundColor: [
                        '#6366f1',
                        '#8b5cf6',
                        '#ec4899',
                        '#f59e0b',
                        '#14b8a6'
                    ],
                    borderColor: '#1e293b',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        labels: {
                            color: '#cbd5e1',
                            font: {
                                size: 12
                            },
                            padding: 15
                        },
                        position: 'right'
                    }
                }
            }
        });
    }
}

// Dark Mode Toggle
function initDarkMode() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    
    // Check for saved preference or default to dark mode
    const isDarkMode = localStorage.getItem('darkMode') !== 'false';
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    } else {
        document.body.classList.add('light-mode');
        darkModeToggle.checked = false;
    }
    
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.remove('light-mode');
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'true');
        } else {
            document.body.classList.remove('dark-mode');
            document.body.classList.add('light-mode');
            localStorage.setItem('darkMode', 'false');
        }
    });
}

// Update Live Data
function updateLiveData() {
    // Update metric cards with random variations (simulating real-time data)
    const metricValues = document.querySelectorAll('.metric-value');
    
    metricValues.forEach((element, index) => {
        const currentValue = parseFloat(element.textContent.replace(/[$,]/g, ''));
        const variation = (Math.random() - 0.5) * 100; // Random variation
        const newValue = Math.max(0, currentValue + variation);
        
        // Format as currency
        if (index === 0) {
            element.textContent = '$' + newValue.toLocaleString('en-US', { maximumFractionDigits: 2 });
        } else if (index === 1) {
            element.textContent = '$' + newValue.toLocaleString('en-US', { maximumFractionDigits: 2 });
        } else if (index === 2) {
            element.textContent = '$' + newValue.toLocaleString('en-US', { maximumFractionDigits: 2 });
        }
    });
}

// Search Functionality
const searchBox = document.querySelector('.search-box');
if (searchBox) {
    searchBox.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const transactionItems = document.querySelectorAll('.transaction-item');
        
        transactionItems.forEach(item => {
            const transactionName = item.querySelector('.transaction-name').textContent.toLowerCase();
            if (transactionName.includes(searchTerm)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// Transaction Filter
const filterSelect = document.querySelector('.filter-select');
if (filterSelect) {
    filterSelect.addEventListener('change', function() {
        // Filter logic can be implemented here
        console.log('Filter by:', this.value);
    });
}

// Date Filter
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    dateInput.addEventListener('change', function() {
        // Date filter logic
        console.log('Filter by date:', this.value);
    });
}

// Smooth interactions
document.addEventListener('click', function(e) {
    // Button animations
    if (e.target.classList.contains('btn-primary') || e.target.classList.contains('btn-secondary')) {
        e.target.style.transform = 'scale(0.98)';
        setTimeout(() => {
            e.target.style.transform = 'scale(1)';
        }, 100);
    }
});

// Responsive sidebar toggle for mobile
function setupMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (window.innerWidth <= 768) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '☰';
        
        // Insert toggle button in header
        const header = document.querySelector('.header');
        header.insertBefore(menuToggle, header.firstChild);
        
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
        
        // Close sidebar when clicking on a nav item
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                sidebar.classList.remove('active');
            });
        });
    }
}

// Format currency values
function formatCurrency(value) {
    return '$' + value.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).format(date);
}

// Initialize mobile menu on load
window.addEventListener('load', setupMobileMenu);
window.addEventListener('resize', setupMobileMenu);

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                navigateToSection('dashboard');
                break;
            case '2':
                e.preventDefault();
                navigateToSection('portfolio');
                break;
            case '3':
                e.preventDefault();
                navigateToSection('markets');
                break;
            case '4':
                e.preventDefault();
                navigateToSection('transactions');
                break;
        }
    }
});

function navigateToSection(sectionId) {
    const navItem = document.querySelector(`[data-section="${sectionId}"]`);
    if (navItem) {
        navItem.click();
    }
}

// Log current metrics for debugging
function logMetrics() {
    console.log('Dashboard initialized successfully');
    console.log('Charts loaded');
    console.log('Dark mode:', localStorage.getItem('darkMode') !== 'false');
}

logMetrics();
