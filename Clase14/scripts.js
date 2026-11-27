
/*let array = ["Juan", "Pedro", "Luciano"];

let objeto = document.querySelector(".principal");

objeto.textContent= "MOL";*/


const alumnos = [
    {nombre: "Ana",curso: "3ro B", nota: 8,},
    {nombre: "Luis", curso: "3ro B",nota:4},
    {nombre:"Sofia", curso: "3ro B", nota:9}

];


let objeto= document.querySelector(".principal")

alumnos.forEach(e=> {

    let estado = "aprobado"
    
    if(e.nota<6) {
        estado= "desaprobado"
    }

    objeto.innerHTML += 
                `<div class="card">
                <h3>${e.nombre}</h3>
                <p>${e.curso}</p>
                <p class="${estado}">${e.nota}</p>
                </div>`

});