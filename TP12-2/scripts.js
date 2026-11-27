let cont=0;
let sumarPares = [1,2,3,4,5,6,];

for (let i = 0; i < sumarPares.length; i++) {
    if (sumarPares[i] % 2 === 0) {
        cont += sumarPares[i];
    }
}
console.log("La suma de los números pares es: " + cont);