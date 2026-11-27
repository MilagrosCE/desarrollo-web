const trabajosPracticos = [
    {
        numero: 1,
        titulo: "Trabajo Práctico 1",
        enlace: "TP3/tarea3.html",
        color: "card-green"
    },
    {
        numero: 2,
        titulo: "Trabajo Práctico 2",
        enlace: "TP4clase7/Tp4.html",
        color: "card-cream"
    },
    {
        numero: 3,
        titulo: "Trabajo Práctico 3",
        enlace: "claseTarjetas/Tarjetas.html",
        color: "card-pink"
    },
    {
        numero: 4,
        titulo: "Trabajo Práctico 4",
        enlace: "clase6/Tp2.html",
        color: "card-blue"
    },
    {
        numero: 5,
        titulo: "Trabajo Práctico 5",
        enlace: "clase4/Clase4.html",
        color: "card-yellow"
    }
];

const contenedor = document.getElementById("contenedor-tps");

trabajosPracticos.forEach((tp) => {
    contenedor.innerHTML += `
        <a href="${tp.enlace}" class="work-card ${tp.color}">
            <div class="card-top">
                <span class="work-icon">✿</span>
                <span class="card-number">${tp.numero}</span>
            </div>
            <h3>${tp.titulo}</h3>
            <span class="card-link">Ver trabajo <b>↗</b></span>
        </a>
    `;
});