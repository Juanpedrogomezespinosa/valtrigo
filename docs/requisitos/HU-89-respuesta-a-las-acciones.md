# HU-89. Respuesta a las acciones

# HU-89. Respuesta a las acciones

Como jugador, quiero que el juego responda con un sonido y un texto a lo que hago, para notar cada acción y saber qué he ganado o gastado.

Criterios de aceptación:

- Cada trabajo tiene su sonido, con el volumen de efectos de las opciones (HU-29): cavar, sembrar, regar, cosechar, talar un tronco y recoger setas o moras. Suena solo si la acción se hace; si falta la herramienta, no cabe en el inventario o no hay energía, no suena.
- Encima del personaje aparece un texto que sube y se desvanece en 1 segundo:
  - Al gastar energía en un trabajo (HU-46), “-[energía] energía”, por ejemplo “-8 energía” al cavar.
  - Al recibir objetos, “+[cantidad] [objeto]”, con el plural del objeto si son varios, por ejemplo “+1 Nabo” o “+2 Manzanas”. Vale para todo lo que se recibe: cosechas, recursos del bosque, la Manzana del manzano, peces, cofres, objetos del suelo y recompensas.
  - Al ganar monedas, “+[cantidad] monedas”, por ejemplo con la recompensa de un encargo, un pedido del tablón, un puzle o un premio de la feria.
- Las ganancias de las compras, las ventas, la cocina y los objetos usados desde el inventario no muestran texto, porque ya se ven en su propia pantalla.
- Si aparecen varios textos a la vez, se colocan uno encima de otro, sin taparse.
- Al cambiar de zona, dormir o cargar una partida no aparece ningún texto: solo cuentan los cambios mientras se juega.
- Correr (HU-76) no muestra texto aunque gaste energía, para no llenar la pantalla.
Escenario 1: Sonido al cavar

- Dado que el jugador tiene una Pala y está frente a una parcela sin cavar
- Cuando pulsa E
- Entonces suena el efecto de cavar
- Y aparece “-8 energía” encima del personaje
Escenario 2: Sin herramienta no suena

- Dado que el jugador no tiene Pala y está frente a una parcela sin cavar
- Cuando pulsa E
- Entonces no suena el efecto de cavar
- Y no aparece ningún texto de energía
Escenario 3: Recoger un objeto

- Dado que el jugador está frente a un arbusto con moras
- Cuando pulsa E
- Entonces suena el efecto de recoger
- Y aparece “+1 Mora” encima del personaje
Escenario 4: Ganar monedas

- Dado que el jugador entrega un pedido del tablón con una recompensa de 30 monedas
- Cuando el pedido se completa
- Entonces aparece “+30 monedas” encima del personaje
Escenario 5: En la tienda no aparece

- Dado que el jugador tiene la tienda abierta
- Cuando vende un objeto
- Entonces no aparece ningún texto encima del personaje
Escenario 6: El texto desaparece

- Dado que acaba de aparecer un texto encima del personaje
- Cuando pasa 1 segundo
- Entonces el texto ya no se ve
