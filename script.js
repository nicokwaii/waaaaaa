document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const messageDisplay = document.getElementById('message');

    // Datos de usuario de ejemplo (idealmente vendrían de un servidor/base de datos)
    const validUsername = 'usuario';
    const validPassword = 'password123';

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita que el formulario se envíe de forma predeterminada

        const username = usernameInput.value.trim(); // .trim() elimina espacios en blanco al inicio/final
        const password = passwordInput.value.trim();

        // Limpiar mensajes anteriores
        messageDisplay.textContent = '';
        messageDisplay.classList.remove('success', 'error');

        if (username === validUsername && password === validPassword) {
            messageDisplay.textContent = '¡Inicio de sesión exitoso!';
            messageDisplay.classList.add('success');
            // Aquí podrías redirigir al usuario a otra página
            // setTimeout(() => {
            //     window.location.href = 'dashboard.html'; // Redirige a una página de dashboard
            // }, 1500); // Espera 1.5 segundos antes de redirigir
        } else {
            messageDisplay.textContent = 'Usuario o contraseña incorrectos.';
            messageDisplay.classList.add('error');
        }
    });
});