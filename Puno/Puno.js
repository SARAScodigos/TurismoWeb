// Lista de ciudades para visitar en Puno
const ciudades = [
    {
        nombre: 'Puno',
        desc: 'Capital de la región, famosa por el Lago Titicaca y sus paisajes nevados.',
        img: 'img/Puno.jpg' // Imagen a colocar luego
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

function mostrarCiudades() {
    const contenedor = document.getElementById('ciudad-lista');
    contenedor.innerHTML = '';
    ciudades.forEach(ciudad => {
        const card = document.createElement('div');
        card.className = 'ciudad';
        card.innerHTML = `
            <div class="ciudad-img">
                <img src="${ciudad.img}" alt="${ciudad.nombre}" class="img-responsive" />
            </div>
            <div class="ciudad-nombre">${ciudad.nombre}</div>
            <div class="ciudad-desc">${ciudad.desc}</div>
        `;
        contenedor.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', mostrarCiudades);