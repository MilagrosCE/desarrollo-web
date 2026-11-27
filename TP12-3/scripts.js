let positivos=0;
let negativo=0;
let cero=0;
let clasificarr = [4,-1,0,8,-3,0];

for(let i=0; i < clasificarr.length; i++){
    if (clasificarr[i] >0){

        positivo = positivos + 1;
    }

    if (clasificar[i]< 0){

        negativo= negativo+1;
    } else {
        cero= cero+1;
    }
}

console.log(`El array: [${clasificarr}] tiene: ${positivos}, ${negativo} y ${cero}`);2
