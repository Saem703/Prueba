document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const username = document.querySelector('#username');
    const password = document.querySelector('#password');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        if (username.value.trim() === '') {
            alert('Por favor ingresa tu usuario');
            username.focus();
            return;
        }

        if (password.value.length < 3) {
            alert('La clave debe tener al menos 3 caracteres');
            password.focus();
            return;
        }

        if (username.value === 'Saem' && password.value === '1234') {
            document.body.innerHTML = '<center><h1>Bienvenido<br></h1></center>';
        } else {
            document.body.innerHTML = '<center><h2>Usuario o clave incorrecta</h2></center><br><h3><a href="Pantalla.html">Regresar</a></h3>';
        }
    });
});