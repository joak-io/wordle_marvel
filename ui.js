import { limpiar, validarLetras } from "./juego.js";

const MAX_INTENTOS = 6;

const respuesta = await fetch("./personajes-6letras.json");
const lista = await respuesta.json();

const nombres = lista.map(nombre => limpiar(nombre));

const contenedor = document.querySelector("#filas");

const secreto = nombres[Math.floor(Math.random() * nombres.length)];
console.log(secreto);

let intentoActual ="";
let contador =0;

document.querySelector("#teclado").addEventListener("click", (evento) => {
    const tecla = evento.target.dataset.letter;
    if(!tecla) return;
    console.log(tecla);
})

function dibujarFila(){}

function procesarTecla(tecla){}

for (let f = 0; f < MAX_INTENTOS; f++) {
  const fila = document.createElement("tr");
  for (let c = 0; c < secreto.length; c++) {
    fila.append(document.createElement("td"));
  }
  contenedor.append(fila);
}