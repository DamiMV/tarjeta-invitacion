const fechaObjetivo = new Date('2026-5-31 23:59:49').getTime();

function actualizarContador() {
    const ahora = new Date().getTime();
    const diferencia = fechaObjetivo - ahora;
    
    // Si ya llegó la fecha
    if (diferencia < 0) {
        document.getElementById('dias').textContent = '0';
        document.getElementById('horas').textContent = '0';
        document.getElementById('minutos').textContent = '0';
        document.getElementById('segundos').textContent = '0';
        document.querySelector('.contador-container h2').textContent = '¡Ya llegó el día! 🎉';
        return;
    }
    
    // Calcular tiempo restante
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);
    
    // Actualizar HTML
    document.getElementById('dias').textContent = dias;
    document.getElementById('horas').textContent = horas;
    document.getElementById('minutos').textContent = minutos;
    document.getElementById('segundos').textContent = segundos;
}

// Actualizar cada segundo
actualizarContador();
setInterval(actualizarContador, 1000);

function mostrarCartel1() {
    document.getElementById('cartel-regalo').style.display = 'flex';
}

function cerrarCartel1() {
    document.getElementById('cartel-regalo').style.display = 'none';
}

function mostrarCartel() {
    document.getElementById('cartel-fotosinvitados').style.display = 'flex';
}

function cerrarCartel() {
    document.getElementById('cartel-fotosinvitados').style.display = 'none';
}