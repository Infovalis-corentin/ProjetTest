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

// Notification System
const notificationBtn = document.getElementById('notificationBtn');
const notificationPanel = document.getElementById('notificationPanel');
const notificationList = document.getElementById('notificationList');
const notificationBadge = document.getElementById('notificationBadge');
const markAllReadBtn = document.getElementById('markAllRead');

// Sample notifications data
let notifications = [
    {
        id: 1,
        type: 'success',
        icon: 'fa-check-circle',
        message: 'Votre commande #1234 a été livrée avec succès',
        time: 'Il y a 5 minutes',
        unread: true
    },
    {
        id: 2,
        type: 'info',
        icon: 'fa-user-plus',
        message: '3 nouveaux utilisateurs se sont inscrits aujourd\'hui',
        time: 'Il y a 1 heure',
        unread: true
    },
    {
        id: 3,
        type: 'warning',
        icon: 'fa-exclamation-triangle',
        message: 'Stock faible pour le produit "Écouteurs Bluetooth"',
        time: 'Il y a 2 heures',
        unread: true
    },
    {
        id: 4,
        type: 'info',
        icon: 'fa-star',
        message: 'Vous avez reçu un nouvel avis 5 étoiles',
        time: 'Il y a 3 heures',
        unread: false
    },
    {
        id: 5,
        type: 'success',
        icon: 'fa-dollar-sign',
        message: 'Paiement de 1,234€ reçu avec succès',
        time: 'Hier',
        unread: false
    }
];

// Render notifications
function renderNotifications() {
    if (notifications.length === 0) {
        notificationList.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <p>Aucune notification</p>
            </div>
        `;
        return;
    }

    notificationList.innerHTML = notifications.map(notif => `
        <div class="notification-item ${notif.unread ? 'unread' : ''}" data-id="${notif.id}">
            <div class="notification-content">
                <div class="notification-icon ${notif.type}">
                    <i class="fas ${notif.icon}"></i>
                </div>
                <div class="notification-text">
                    <p>${notif.message}</p>
                    <span class="notification-time">${notif.time}</span>
                    <div class="notification-actions">
                        <button class="notification-delete" data-id="${notif.id}">
                            <i class="fas fa-trash"></i> Supprimer
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Update badge
    updateBadge();
    
    // Add event listeners to notifications
    addNotificationEventListeners();
}

// Update badge count
function updateBadge() {
    const unreadCount = notifications.filter(n => n.unread).length;
    if (unreadCount > 0) {
        notificationBadge.textContent = unreadCount;
        notificationBadge.classList.remove('hidden');
    } else {
        notificationBadge.classList.add('hidden');
    }
}

// Add event listeners to notification items
function addNotificationEventListeners() {
    // Mark as read on click
    document.querySelectorAll('.notification-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (!e.target.closest('.notification-delete')) {
                const id = parseInt(item.dataset.id);
                markAsRead(id);
            }
        });
    });

    // Delete notification
    document.querySelectorAll('.notification-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            deleteNotification(id);
        });
    });
}

// Mark notification as read
function markAsRead(id) {
    const notification = notifications.find(n => n.id === id);
    if (notification && notification.unread) {
        notification.unread = false;
        renderNotifications();
    }
}

// Mark all as read
function markAllAsRead() {
    notifications.forEach(n => n.unread = false);
    renderNotifications();
}

// Delete notification
function deleteNotification(id) {
    notifications = notifications.filter(n => n.id !== id);
    renderNotifications();
}

// Toggle notification panel
notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notificationPanel.classList.toggle('active');
    notificationBtn.classList.toggle('active');
});

// Mark all as read
markAllReadBtn.addEventListener('click', () => {
    markAllAsRead();
});

// Close panel when clicking outside
document.addEventListener('click', (e) => {
    if (!notificationPanel.contains(e.target) && !notificationBtn.contains(e.target)) {
        notificationPanel.classList.remove('active');
        notificationBtn.classList.remove('active');
    }
});

// Initialize notifications
renderNotifications();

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

// =============================================
// User Profile Management
// =============================================

const profileModalOverlay = document.getElementById('profileModalOverlay');
const profileModal = document.getElementById('profileModal');
const profileForm = document.getElementById('profileForm');
const profileModalClose = document.getElementById('profileModalClose');
const profileCancelBtn = document.getElementById('profileCancelBtn');
const userProfileBtn = document.getElementById('userProfileBtn');

const profileFirstName = document.getElementById('profileFirstName');
const profileLastName = document.getElementById('profileLastName');
const profileEmail = document.getElementById('profileEmail');
const profileAvatarPreview = document.getElementById('profileAvatarPreview');
const headerAvatar = document.getElementById('headerAvatar');
const headerUserName = document.getElementById('headerUserName');

let selectedAvatarColor = '667eea';

// Default profile
const defaultProfile = {
    firstName: 'John',
    lastName: 'Doe',
    email: '',
    avatarColor: '667eea'
};

// Load profile from localStorage
function loadProfile() {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : { ...defaultProfile };
}

// Save profile to localStorage
function saveProfile(profile) {
    localStorage.setItem('userProfile', JSON.stringify(profile));
}

// Build avatar URL from name & color
function getAvatarUrl(firstName, lastName, color) {
    const name = encodeURIComponent((firstName + '+' + lastName).trim());
    return `https://ui-avatars.com/api/?name=${name}&background=${color}&color=fff`;
}

// Apply profile data to the UI (header)
function applyProfileToUI(profile) {
    const fullName = (profile.firstName + ' ' + profile.lastName).trim();
    headerUserName.textContent = fullName || 'Utilisateur';
    const avatarUrl = getAvatarUrl(profile.firstName, profile.lastName, profile.avatarColor);
    headerAvatar.src = avatarUrl;
}

// Fill modal form with current profile
function fillProfileForm(profile) {
    profileFirstName.value = profile.firstName;
    profileLastName.value = profile.lastName;
    profileEmail.value = profile.email;
    selectedAvatarColor = profile.avatarColor;
    updateAvatarPreview();
    highlightSelectedColor();
    clearFormErrors();
}

// Update avatar preview inside modal
function updateAvatarPreview() {
    const fn = profileFirstName.value || 'U';
    const ln = profileLastName.value || '';
    profileAvatarPreview.src = getAvatarUrl(fn, ln, selectedAvatarColor);
}

// Highlight selected color button
function highlightSelectedColor() {
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.color === selectedAvatarColor);
    });
}

// Clear validation errors
function clearFormErrors() {
    document.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-group input').forEach(el => el.classList.remove('invalid'));
}

// Validate form and return errors object (empty = valid)
function validateProfileForm() {
    const errors = {};
    const fn = profileFirstName.value.trim();
    const ln = profileLastName.value.trim();
    const email = profileEmail.value.trim();

    if (!fn) errors.firstName = 'Le prénom est requis.';
    else if (fn.length < 2) errors.firstName = 'Le prénom doit contenir au moins 2 caractères.';

    if (!ln) errors.lastName = 'Le nom est requis.';
    else if (ln.length < 2) errors.lastName = 'Le nom doit contenir au moins 2 caractères.';

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = 'Adresse email invalide.';
    }
    return errors;
}

// Show validation errors on the form
function showFormErrors(errors) {
    clearFormErrors();
    if (errors.firstName) {
        document.getElementById('firstNameError').textContent = errors.firstName;
        profileFirstName.classList.add('invalid');
    }
    if (errors.lastName) {
        document.getElementById('lastNameError').textContent = errors.lastName;
        profileLastName.classList.add('invalid');
    }
    if (errors.email) {
        document.getElementById('emailError').textContent = errors.email;
        profileEmail.classList.add('invalid');
    }
}

// Open modal
function openProfileModal() {
    const profile = loadProfile();
    fillProfileForm(profile);
    profileModalOverlay.classList.add('active');
}

// Close modal
function closeProfileModal() {
    profileModalOverlay.classList.remove('active');
}

// --- Event listeners ---

// Open on header avatar click
userProfileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openProfileModal();
});

// Close buttons
profileModalClose.addEventListener('click', closeProfileModal);
profileCancelBtn.addEventListener('click', closeProfileModal);

// Close on overlay click (outside modal)
profileModalOverlay.addEventListener('click', (e) => {
    if (e.target === profileModalOverlay) closeProfileModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && profileModalOverlay.classList.contains('active')) {
        closeProfileModal();
    }
});

// Color picker
document.querySelectorAll('.color-option').forEach(btn => {
    btn.addEventListener('click', () => {
        selectedAvatarColor = btn.dataset.color;
        highlightSelectedColor();
        updateAvatarPreview();
    });
});

// Live avatar preview when typing name
profileFirstName.addEventListener('input', updateAvatarPreview);
profileLastName.addEventListener('input', updateAvatarPreview);

// Form submit
profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const errors = validateProfileForm();
    if (Object.keys(errors).length > 0) {
        showFormErrors(errors);
        return;
    }
    const profile = {
        firstName: profileFirstName.value.trim(),
        lastName: profileLastName.value.trim(),
        email: profileEmail.value.trim(),
        avatarColor: selectedAvatarColor
    };
    saveProfile(profile);
    applyProfileToUI(profile);
    closeProfileModal();
});

// Initialize profile on page load
(function initProfile() {
    const profile = loadProfile();
    applyProfileToUI(profile);
})();
