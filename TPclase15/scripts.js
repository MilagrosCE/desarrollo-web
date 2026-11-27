
let productos = [
    { id: 1, nombre: "Auriculares Bluetooth", categoria: "Audio", precio: 25000, stock: 12, imagen: "https://picsum.photos/seed/auriculares/400/260" },
    { id: 2, nombre: "Teclado Mecánico", categoria: "Periféricos", precio: 48000, stock: 0, imagen: "https://picsum.photos/seed/teclado/400/260" },
    { id: 3, nombre: "Mouse Inalámbrico", categoria: "Periféricos", precio: 15000, stock: 5, imagen: "https://picsum.photos/seed/mouse/400/260" },
    { id: 4, nombre: "Monitor 24 pulgadas", categoria: "Pantallas", precio: 180000, stock: 3, imagen: "https://picsum.photos/seed/monitor/400/260" },
    { id: 5, nombre: "Webcam Full HD", categoria: "Video", precio: 32000, stock: 0, imagen: "https://picsum.photos/seed/webcam/400/260" }
];

let objeto = document.querySelector(".principal");

productos.forEach(e => {

    let stock = "haystock";
    let mensaje = "✓ Disponible";

    if (e.stock == 0) {
        stock = "nohaystock";
        mensaje = "✕ Sin stock";
    }

    objeto.innerHTML += `
        <div class="card">

            <img src="${e.imagen}"
                alt="${e.nombre}"
                class="imagen">

            <h2>${e.nombre}</h2>

            <p class="categoria">${e.categoria}</p>

            <p class="precio">
                $${e.precio}
            </p>

            <p class="${stock}">
                ${mensaje}
            </p>

            <p>Unidades disponibles: ${e.stock}</p>

            <button ${e.stock == 0 ? "disabled" : ""}>
                ${e.stock == 0 ? "No disponible" : "Ver producto ♡"}
            </button>

        </div>
    `;
});
