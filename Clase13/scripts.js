/*const persona={

}

let arr=["pedro","juan","maria"];*/

let arrIes= [
{   nombre:"Lisandro",
    apellido:"Martinez",
    edad:28,
    activo: false
},

{
    nombre:"Cuti",
    apellido:"Romero",
    edad:28,
    activo: false
},

{   nombre:"Enzo",
    apellido:"Fernandez",
    edad:25,
    activo: true
},

{   nombre:"Zayn",
    apellido:"Malik",
    edad:34,
    activo: true
}


]

/*for(let i=0; i < arr.length; i++){

    console.log(`hola tu nombre es: ${arr}`)
}*/

arrIes.forEach(e =>{

    if (e.activo=== true){

    console.log(`Tu nombre es ${e.nombre}, tu apellido es ${e.apellido}, tu edad es ${e.edad} y tu estado en la carrera es: alumno regular`)}

})

/*
1. Crear un array con n objetos y cada uno debe incluir una propiedad booleana
2. Utilizar un for each para mostrar los elementos que cumplan o no con dicha propiedad booleana 
3. Imprimir en pantalla solo los elementos que correspondan
*/


