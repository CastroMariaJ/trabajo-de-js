const btnCargar = document.getElementById('btnCargar');
const contenedor = document.getElementById('contenedorPeliculasYySeries');
const estado = document.getElementById('estado');
const errorDiv = document.getElementById('error');
const log = document.getElementById('log');
const subtitulo = document.getElementById('subtitulo');

async function cargarContenido() {

    contenedor.innerHTML = '';
    btnCargar.disabled = true;

    estado.style.display = 'block';
    estado.style.marginTop = '15px';

    estado.textContent = 'Cargando Películas y Series...';

    try {
        const respuesta = await fetch('./datos.json');

        if (!respuesta.ok) {
            throw new Error(`Error al cargar el contenido (${respuesta.status})`);
        }

        const contenido = await respuesta.json();

        if (!Array.isArray(contenido) || contenido.length === 0) {
            throw new Error('Error en el formato del Contenido.');
        }

        console.log(contenido);

        contenido.forEach(item => {
            const tarjeta = document.createElement('div');
            tarjeta.className = 'tarjeta';

            const colorCalificacion =
                item.calificacion >= 9.0 ? 'calificacion-alto' :
                item.calificacion >= 7.5 ? 'calificacion-medio' :
                'calificacion-bajo';

            const detalle = item.temporadas
                ? `Temporadas: ${item.temporadas}`
                : `Duración: ${item.duracion_min} min`;

            tarjeta.innerHTML = `
                <img src="${item.foto}" alt="${item.nombre}">
                <div class="info">
                    <h3>${item.nombre}</h3>
                    <div class="calificacion ${colorCalificacion}">
                        ${item.calificacion}
                    </div>
                    <div class="genero">${item.genero}</div>
                    <div class="pais">${item.pais}</div>
                    <div>${detalle}</div>
                </div>`;

            contenedor.appendChild(tarjeta);
        });

        estado.textContent = `Mostrando ${contenido.length} series y películas`;

    } catch (error) {
        console.log('Error: ' + error);

        errorDiv.textContent = `No fue posible cargar el Contenido: ${error.message}`;
        errorDiv.classList.remove('oculto');
        errorDiv.classList.add('info');

    } finally {
        btnCargar.disabled = false;
    }
}

function mostrarLog(mensaje) {
    log.textContent = `${mensaje} | ${new Date().toLocaleTimeString()}`;
}


document.getElementById('demo-getId').addEventListener('click', () => {
    const titulo = document.getElementById('titulo');
    titulo.style.color = '#9a17ce';
    mostrarLog("uso de getElementById para cambiar el color del título");
});

document.getElementById('demo-queryAll').addEventListener('click', () => {
    const calificacionesAltas = document.querySelectorAll('.calificacion-alto');
    calificacionesAltas.forEach(el => el.closest('.tarjeta').classList.add('destacado'));
    mostrarLog("uso de querySelectorAll para destacar contenido con calificación alta");
});

document.getElementById('demo-classList').addEventListener('click', () => {
    document.querySelectorAll('.tarjeta').forEach(i => i.classList.toggle('destacado'));
    mostrarLog("uso de classList para alternar la clase destacado en las tarjetas");
});

document.getElementById('demo-atributos').addEventListener('click', () => {
    btnCargar.toggleAttribute('disabled');
    btnCargar.setAttribute('title', btnCargar.disabled ? 'Deshabilitado' : 'Habilitado');
    mostrarLog("uso de setAttribute y toggleAttribute para controlar el estado del botón cargar");
});


btnCargar.addEventListener('click', cargarContenido);