// Authentication Module
let currentUser = { role: 'tourist', userId: 'guest' };

async function initAuth() {
    try {
        const user = await API.getCurrentUser();
        currentUser = user;
        updateAuthUI();
    } catch (error) {
        console.error('Auth init failed:', error);
    }
}

function updateAuthUI() {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userInfo = document.getElementById('userInfo');

    if (currentUser.role === 'admin') {
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (userInfo) {
            userInfo.textContent = `Admin: ${currentUser.username || 'Admin'}`;
            userInfo.style.display = 'inline-block';
        }
    } else if (currentUser.userId !== 'guest') {
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        if (userInfo) {
            userInfo.textContent = `User: ${currentUser.username || currentUser.userId}`;
            userInfo.style.display = 'inline-block';
        }
    } else {
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        if (userInfo) userInfo.style.display = 'none';
    }
}

function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function hideLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

async function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const result = await API.login(username, password);
        if (result.success) {
            currentUser = result.user;
            updateAuthUI();
            hideLoginModal();
            // Reload current section to update UI based on role
            const activeSection = document.querySelector('.section.active');
            if (activeSection) {
                const sectionId = activeSection.id;
                if (window[sectionId + 'Module'] && window[sectionId + 'Module'].load) {
                    window[sectionId + 'Module'].load();
                }
            }
        }
    } catch (error) {
        alert('Login failed: ' + error.message);
    }
}

function handleLogout() {
    currentUser = { role: 'tourist', userId: 'guest' };
    updateAuthUI();
    // Redirect to home
    showSection('home');
}

function isAdmin() {
    return currentUser.role === 'admin';
}

function getCurrentUserId() {
    return currentUser.userId;
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
    initAuth();

    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginForm = document.getElementById('loginForm');
    const loginModal = document.getElementById('loginModal');
    const closeBtns = document.querySelectorAll('.close');

    if (loginBtn) {
        loginBtn.addEventListener('click', showLoginModal);
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    closeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
});

// Export for use in other modules
window.Auth = { currentUser, isAdmin, getCurrentUserId, updateAuthUI };

