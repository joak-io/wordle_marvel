# Wordle de personajes de Marvel
 
Juego tipo Wordle en JavaScript: hay que adivinar el nombre de un personaje de Marvel en un máximo de 6 intentos.
 
> **Estado:** en desarrollo. La lógica del juego está terminada y funciona por consola. La interfaz web es el siguiente paso.
 
## Cómo se juega
 
Se elige un personaje secreto al azar. Cada intento tiene que ser un nombre de la lista y tener el mismo número de letras que el secreto. Los intentos no válidos no gastan turno.
 
Por cada letra, el juego responde:
 
| Resultado | Significado |
|---|---|
| `igual` | La letra está en esa posición |
| `parcial` | La letra está en el nombre, pero en otra posición |
| `nada` | La letra no está, o ya se han marcado todas las veces que aparece |
 
Ejemplo con el secreto `THANOS` y el intento `MANTIS`:
 
| M | A | N | T | I | S |
|---|---|---|---|---|---|
| nada | parcial | parcial | parcial | nada | igual |
 