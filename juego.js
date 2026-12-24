export function limpiar(texto) { //Esto normaliza todo, un "Visión" queda en "VISION"
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}


export function validarLetras(intento, secreto){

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
