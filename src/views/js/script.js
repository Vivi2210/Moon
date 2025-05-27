// Funciones para mostrar/ocultar modales
function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function hideModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// API Configuration
const API_URL = 'http://localhost:8080/api';

// Form validation functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return re.test(password);
}

// Registration handling
async function handleRegister(event) {
    event.preventDefault();
    console.log('Register form submitted');
    
    // Get form values
    const name = document.getElementById('regNombre').value.trim();
    const document = document.getElementById('regID').value.trim();
    const age = document.getElementById('regEdad').value.trim();
    const email = document.getElementById('regCorreo').value.trim();
    const confirmEmail = document.getElementById('regConfirmCorreo').value.trim();
    const password = document.getElementById('regContrasena').value;
    const confirmPassword = document.getElementById('regConfirmContrasena').value;
    
    console.log('Register data:', { name, document, age, email });
    
    // Basic validations
    if (!name || !document || !age || !email || !password) {
        showError('Todos los campos son obligatorios', 'registerError');
        return;
    }

    if (!validateEmail(email)) {
        showError('Por favor ingrese un correo electrónico válido', 'registerError');
        return;
    }

    if (email !== confirmEmail) {
        showError('Los correos no coinciden', 'registerError');
        return;
    }

    if (!validatePassword(password)) {
        showError('La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial', 'registerError');
        return;
    }

    if (password !== confirmPassword) {
        showError('Las contraseñas no coinciden', 'registerError');
        return;
    }

    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 120) {
        showError('La edad debe ser un número válido entre 18 y 120 años', 'registerError');
        return;
    }

    try {
        console.log('Sending register request to:', `${API_URL}/auth/register`);
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                document: document,
                age: ageNum,
                email: email,
                password: password,
                rol: 'USUARIO'
            })
        });

        console.log('Register response:', response);
        const data = await response.json();
        console.log('Register data:', data);

        if (response.ok) {
            alert('Registro exitoso. Por favor inicia sesión.');
            hideModal('registerModal');
            showModal('loginModal');
            document.getElementById('registerForm').reset();
        } else {
            const errorMsg = data.message || 'Error en el registro';
            console.error('Error:', errorMsg);
            showError(errorMsg, 'registerError');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Error al intentar registrarse', 'registerError');
    }
}

// Login handling
async function handleLogin(event) {
    event.preventDefault();
    console.log('Login form submitted');
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    console.log('Login attempt with:', { email });
    
    try {
        console.log('Sending request to:', `${API_URL}/auth/login`);
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                correo: email,
                contrasena: password
            })
        });

        console.log('Response status:', response.status);
        const data = await response.json();
        console.log('Response data:', data);

        if (response.ok) {
            localStorage.setItem('userToken', data.token);
            localStorage.setItem('userType', data.user.rol);
            
            hideModal('loginModal');
            updateUIAfterLogin(data.user.rol);
            alert('¡Inicio de sesión exitoso!');
        } else {
            const errorMsg = data.message || 'Error al iniciar sesión';
            console.error('Error:', errorMsg);
            showError(errorMsg, 'loginError');
        }
    } catch (error) {
        console.error('Error completo:', error);
        showError('Error al intentar iniciar sesión', 'loginError');
    }
}

// UI Helper functions
function showError(message, elementId = 'registerError') {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    } else {
        alert(message);
    }
}

function updateUIAfterLogin(userType) {
    document.querySelector('.login-btn').style.display = 'none';
    
    if (userType === 'ADMIN') {
        document.getElementById('adminPanel').style.display = 'block';
        document.getElementById('userPanel').style.display = 'none';
    } else {
        document.getElementById('userPanel').style.display = 'block';
        document.getElementById('adminPanel').style.display = 'none';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}); 