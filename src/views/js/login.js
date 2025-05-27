document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('http://localhost:8080/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correo: email,
                contrasena: password
            })
        });

        const data = await response.json();
        
        if (response.ok) {
            // Guardar el token o información del usuario
            localStorage.setItem('userToken', data.token);
            localStorage.setItem('userType', data.tipo);
            
            // Redirigir según el tipo de usuario
            if (data.tipo === 'ADMIN') {
                window.location.href = 'admin/dashboard.html';
            } else if (data.tipo === 'USUARIO') {
                window.location.href = 'usuario/dashboard.html';
            } else if (data.tipo === 'PROVEEDOR') {
                window.location.href = 'proveedor/dashboard.html';
            }
        } else {
            alert('Credenciales incorrectas');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al intentar iniciar sesión');
    }
}); 