let contador=0;
for (let intento of intentosPrueba){

    intento = limpiar(intento);
    let resultado ="";

    if(intento.length !== secreto.length || !nombres.includes(intento)){
        console.log("Intento inválido");
        continue;
    }
    contador++;
    resultado = validarLetras(intento, secreto);
    console.log(resultado);

    if(intento === secreto){
        console.log("Ganaste");
        break;
    }else if (contador ===6){
        console.log("Perdiste, el personaje era ", secreto);
        break;
    }
}
console.log(contador, "intentos");