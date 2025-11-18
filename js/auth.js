// Sistema de autenticación

// Verificar si el usuario está autenticado
function isAuthenticated() {
    return Storage.get('isAuthenticated') === true;
}

// Iniciar sesión
function login(username, password) {
    // Usuario de prueba: admin / admin123
    if (username === 'admin' && password === 'admin123') {
        Storage.set('isAuthenticated', true);
        Storage.set('currentUser', { username: 'admin', role: 'admin' });
        return true;
    }
    return false;
}

// Cerrar sesión
function logout() {
    Storage.remove('isAuthenticated');
    Storage.remove('currentUser');
    window.location.href = 'index.html';
}

// Proteger páginas de administración
function protectAdminPage() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
    }
}

// Redirigir si ya está autenticado
function redirectIfAuthenticated() {
    if (isAuthenticated()) {
        window.location.href = 'admin.html';
    }
}

// Manejo del formulario de login
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        // Redirigir si ya está autenticado
        redirectIfAuthenticated();
        
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            if (login(username, password)) {
                if (rememberMe) {
                    Storage.set('rememberMe', true);
                }
                showNotification('Inicio de sesión exitoso', 'success');
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 1000);
            } else {
                showNotification('Usuario o contraseña incorrectos', 'error');
            }
        });
    }
    
    // Botón de cerrar sesión
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                logout();
            }
        });
    }
});
