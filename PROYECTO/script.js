// Interactividad general: buscador, menú activo y formulario de contacto

// 1. Buscador: filtra los lanzamientos por nombre
const buscador = document.getElementById('buscador');
const formBusqueda = document.getElementById('form-busqueda');
const mensajeVacio = document.getElementById('sin-resultados');

function filtrarLanzamientos() {
    const texto = buscador.value.trim().toLowerCase();
    const tarjetas = document.querySelectorAll('.lanzamiento');
    let visibles = 0;

    tarjetas.forEach(function (tarjeta) {
        const titulo = tarjeta.querySelector('.card-title').textContent.toLowerCase();
        const coincide = titulo.includes(texto);
        tarjeta.classList.toggle('d-none', !coincide);
        if (coincide) visibles++;
    });

    mensajeVacio.classList.toggle('d-none', visibles > 0);
}

buscador.addEventListener('input', filtrarLanzamientos);
formBusqueda.addEventListener('submit', function (evento) {
    evento.preventDefault();
    filtrarLanzamientos();
    document.getElementById('ultimos-lanzamientos').scrollIntoView();
});

// 2. Menú: marca la sección que se está viendo
const enlaces = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
const secciones = Array.from(enlaces)
    .map(function (enlace) { return document.querySelector(enlace.getAttribute('href')); })
    .filter(Boolean);

window.addEventListener('scroll', function () {
    let actual = secciones[0];
    secciones.forEach(function (seccion) {
        if (seccion.getBoundingClientRect().top <= 120) actual = seccion;
    });
    enlaces.forEach(function (enlace) {
        enlace.classList.toggle('active', enlace.getAttribute('href') === '#' + actual.id);
    });
});

// 3. Formulario de contacto (validación en el navegador)
const formContacto = document.getElementById('form-contacto');
const estado = document.getElementById('contacto-estado');

formContacto.addEventListener('submit', function (evento) {
    evento.preventDefault();
    formContacto.classList.add('was-validated');
    if (!formContacto.checkValidity()) {
        estado.textContent = '';
        return;
    }
    const nombre = document.getElementById('nombre').value.trim();
    estado.textContent = 'Gracias, ' + nombre + '. Esta es una versión de demostración: el mensaje no se envía a ningún servidor.';
    formContacto.reset();
    formContacto.classList.remove('was-validated');
});
