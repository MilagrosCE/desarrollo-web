let mayor=0;
let menor=0;
let SegundoMayor = [5,9,2,9,7];

for (let i = 0; i < SegundoMayor.length; i++) {
    if (SegundoMayor[i] > mayor) {
        menor = mayor;
        mayor = SegundoMayor[i];
    }

    if (SegundoMayor[i] < menor && SegundoMayor[i] > mayor) {
        menor = SegundoMayor[i];
    }
}
console.log("El segundo mayor es: " + menor);
