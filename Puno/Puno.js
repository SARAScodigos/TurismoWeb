// =============================
// Datos de ciudades de Puno (tarjetas)
// =============================
const ciudades = [
    {
        nombre: 'Puno',
        desc: 'Capital de la región, famosa por el Lago Titicaca y sus paisajes nevados.',
        img: 'img/Puno.jpg'
    },
    {
        nombre: 'Juliaca',
        desc: 'Ciudad comercial, puerta de entrada a la región y cercana a la nieve.',
        img: 'img/Juliaca.jpg'
    },
    {
        nombre: 'Lampa',
        desc: 'Conocida como la ciudad rosada, con arquitectura colonial y clima frío.',
        img: 'img/Lampa.jpg'
    },
    {
        nombre: 'Ilave',
        desc: 'Ciudad a orillas del río Ilave, ideal para explorar la naturaleza.',
        img: 'img/Ilave.jpg'
    },
    {
        nombre: 'Azángaro',
        desc: 'Centro ganadero y agrícola, rodeado de paisajes andinos.',
        img: 'img/Azangaro.jpg'
    }
];

// =============================
// Detalles extendidos de cada ciudad (para modal)
// =============================
const detallesCiudades = [
    {
        nombre: 'Puno',
        texto: 'Puno es conocida como la capital folclórica del Perú. Además del Lago Titicaca, puedes visitar las islas flotantes de los Uros, la Catedral y disfrutar de festividades como la Candelaria.',
        img: 'img/Puno_detalle.jpg'
    },
    {
        nombre: 'Juliaca',
        texto: 'Juliaca es un importante centro comercial y de transporte. Destacan su feria dominical, la iglesia Santa Catalina y su cercanía a sitios arqueológicos.',
        img: 'img/Juliaca_detalle.jpg'
    },
    {
        nombre: 'Lampa',
        texto: 'Lampa, la ciudad rosada, es famosa por su iglesia colonial, el puente de piedra y su ambiente tranquilo. Es ideal para los amantes de la historia y la arquitectura.',
        img: 'img/Lampa_detalle.jpg'
    },
    {
        nombre: 'Ilave',
        texto: 'Ilave se ubica a orillas del río del mismo nombre. Es un punto de partida para explorar la naturaleza y la cultura aimara.',
        img: 'img/Ilave_detalle.jpg'
    },
    {
        nombre: 'Azángaro',
        texto: 'Azángaro es un centro ganadero y agrícola. Destaca por su iglesia San Jerónimo y su tradicional feria ganadera.',
        img: 'img/Azangaro_detalle.jpg'
    }
];

// =============================
// Renderizado de tarjetas de ciudades
// =============================
function mostrarCiudades() {
    const contenedor = document.getElementById('ciudad-lista');
    if (!contenedor) return;
    contenedor.innerHTML = '';
    ciudades.forEach((ciudad, idx) => {
        const card = document.createElement('div');
        card.className = 'ciudad';
        card.tabIndex = 0;
        card.innerHTML = `
            <div class="ciudad-img">
                <img src="${ciudad.img}" alt="Imagen de ${ciudad.nombre}" class="img-responsive" loading="lazy" />
            </div>
            <div class="ciudad-nombre">${ciudad.nombre}</div>
            <div class="ciudad-desc">${ciudad.desc}</div>
        `;
        card.addEventListener('click', () => mostrarModal(idx));
        contenedor.appendChild(card);
    });
}

// =============================
// Modal flotante para detalles de ciudad
// =============================
function mostrarModal(idx) {
    const detalle = detallesCiudades[idx];
    let modal = document.getElementById('modal-ciudad');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'modal-ciudad';
        document.body.appendChild(modal);
    }
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content" role="dialog" aria-modal="true">
            <button class="modal-close" aria-label="Cerrar">&times;</button>
            <h2>${detalle.nombre}</h2>
            <img src="${detalle.img}" alt="Vista de ${detalle.nombre}" class="modal-img" loading="lazy" />
            <p>${detalle.texto}</p>
        </div>
    `;
    modal.style.display = 'flex';

    // Cerrar modal al hacer click en botón o fuera del contenido
    modal.querySelector('.modal-close').onclick = cerrarModal;
    modal.querySelector('.modal-overlay').onclick = cerrarModal;
    // Cerrar con Escape
    document.addEventListener('keydown', cerrarConEscape);
}

function cerrarModal() {
    const modal = document.getElementById('modal-ciudad');
    if (modal) {
        modal.style.display = 'none';
        modal.innerHTML = '';
        document.removeEventListener('keydown', cerrarConEscape);
    }
}
function cerrarConEscape(e) {
    if (e.key === 'Escape') cerrarModal();
}

// =============================
// Inicialización al cargar la página
// =============================
document.addEventListener('DOMContentLoaded', mostrarCiudades);