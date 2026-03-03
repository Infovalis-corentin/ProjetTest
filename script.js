// Theme Switcher
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);

// Update icon based on current theme
if (currentTheme === 'dark') {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    const theme = body.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon
    if (newTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    
    // Update charts colors for dark theme
    updateChartsTheme(newTheme);
});

// Menu Toggle for Mobile
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Get initial theme colors
function getThemeColors() {
    const theme = body.getAttribute('data-theme');
    const isDark = theme === 'dark';
    return {
        gridColor: isDark ? '#334155' : '#f3f4f6',
        textColor: isDark ? '#cbd5e1' : '#9ca3af',
        tooltipBg: isDark ? '#1e293b' : '#fff',
        tooltipText: isDark ? '#f1f5f9' : '#1f2937',
        tooltipBorder: isDark ? '#475569' : '#e5e7eb'
    };
}

let themeColors = getThemeColors();

// Sales Chart
const salesCtx = document.getElementById('salesChart').getContext('2d');
const salesChart = new Chart(salesCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
        datasets: [{
            label: 'Ventes 2024',
            data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 38000, 42000, 45000],
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: '#667eea',
            pointBorderColor: '#fff',
            pointBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: themeColors.tooltipBg,
                titleColor: themeColors.tooltipText,
                bodyColor: themeColors.textColor,
                borderColor: themeColors.tooltipBorder,
                borderWidth: 1,
                padding: 12,
                displayColors: false,
                callbacks: {
                    label: function(context) {
                        return context.parsed.y.toLocaleString('fr-FR') + '€';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: themeColors.gridColor,
                    drawBorder: false
                },
                ticks: {
                    color: themeColors.textColor,
                    callback: function(value) {
                        return value.toLocaleString('fr-FR') + '€';
                    }
                }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false
                },
                ticks: {
                    color: themeColors.textColor
                }
            }
        }
    }
});

// Category Chart
const categoryCtx = document.getElementById('categoryChart').getContext('2d');
const categoryChart = new Chart(categoryCtx, {
    type: 'doughnut',
    data: {
        labels: ['Électronique', 'Vêtements', 'Alimentation', 'Livres', 'Autres'],
        datasets: [{
            data: [35, 25, 20, 12, 8],
            backgroundColor: [
                '#667eea',
                '#48bb78',
                '#ed8936',
                '#9f7aea',
                '#4299e1'
            ],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 15,
                    usePointStyle: true,
                    font: {
                        size: 12
                    },
                    color: themeColors.textColor
                }
            },
            tooltip: {
                backgroundColor: themeColors.tooltipBg,
                titleColor: themeColors.tooltipText,
                bodyColor: themeColors.textColor,
                borderColor: themeColors.tooltipBorder,
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function(context) {
                        return context.label + ': ' + context.parsed + '%';
                    }
                }
            }
        }
    }
});

// Animate numbers on load
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value.toLocaleString('fr-FR');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stat numbers on page load
window.addEventListener('load', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((stat) => {
        const text = stat.textContent;
        const number = parseInt(text.replace(/[^0-9]/g, ''));
        if (number) {
            stat.textContent = '0';
            animateValue(stat, 0, number, 1000);
        }
    });
});

// Add active state to nav items
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
    });
});

// Update charts theme
function updateChartsTheme(theme) {
    const isDark = theme === 'dark';
    const gridColor = isDark ? '#334155' : '#f3f4f6';
    const textColor = isDark ? '#cbd5e1' : '#9ca3af';
    const tooltipBg = isDark ? '#1e293b' : '#fff';
    const tooltipText = isDark ? '#f1f5f9' : '#1f2937';
    const tooltipBorder = isDark ? '#475569' : '#e5e7eb';
    
    // Update sales chart
    salesChart.options.scales.y.grid.color = gridColor;
    salesChart.options.scales.y.ticks.color = textColor;
    salesChart.options.scales.x.ticks.color = textColor;
    salesChart.options.plugins.tooltip.backgroundColor = tooltipBg;
    salesChart.options.plugins.tooltip.titleColor = tooltipText;
    salesChart.options.plugins.tooltip.bodyColor = textColor;
    salesChart.options.plugins.tooltip.borderColor = tooltipBorder;
    salesChart.update();
    
    // Update category chart
    categoryChart.options.plugins.legend.labels.color = textColor;
    categoryChart.options.plugins.tooltip.backgroundColor = tooltipBg;
    categoryChart.options.plugins.tooltip.titleColor = tooltipText;
    categoryChart.options.plugins.tooltip.bodyColor = textColor;
    categoryChart.options.plugins.tooltip.borderColor = tooltipBorder;
    categoryChart.update();
}
