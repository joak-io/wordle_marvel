const nombres = require("./personajes-6letras.json");
function limpiar(texto) { //Esto normaliza todo, un "Visión" queda en "VISION"
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}


//let texto = prompt("Introduce tu personaje: ");
const intento = limpiar("Magneto");

const secreto =limpiar("Ciclope");

let orden = [];
//const encontrado = texto === secreto;

for (let i = 0; i<secreto.length; i++){
    if(intento[i]===secreto[i]){
        orden.push("igual");
    }else if(secreto.includes(intento[i])){
        orden.push("parcial");
    }else{
        orden.push("nada");
    }
}

console.log(orden);


/*if(encontrado){
    console.log("Haz encontrado el secreto");
}else{
    console.log("No lo encontraste");
}*/
