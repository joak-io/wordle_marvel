const nombresSucios = require("./personajes-6letras.json");
function limpiar(texto) { //Esto normaliza todo, un "Visión" queda en "VISION"
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}
const nombres = nombresSucios.map(nombre => limpiar(nombre));


//let texto = prompt("Introduce tu personaje: ");
//const intento = limpiar("Mantis");


function validarLetras(intento, secreto){

    const disponibles = [...secreto];
    let orden = Array(secreto.length).fill("nada");

    for (let i = 0; i<disponibles.length; i++){
        if(intento[i]===disponibles[i]){
            orden[i]="igual";
            disponibles[i]= null;
        }
    }
    for(let i = 0; i<disponibles.length; i++){
        let posicion = disponibles.indexOf(intento[i]);

        if(posicion !== -1 && orden[i] !== "igual"){
            orden[i]=("parcial");
            disponibles[posicion]= null;
        }
    }
    return orden;
}

const indice = Math.floor(Math.random() * nombres.length);
const nombreSecreto = nombres[indice];
const secreto = limpiar(nombreSecreto);


const intentosPrueba = ["Mantis", "Avispa", "Karnak", "Nébula", "Bishop", "Bestia"];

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

/*if(encontrado){
    console.log("Haz encontrado el secreto");
}else{
    console.log("No lo encontraste");
}*/
