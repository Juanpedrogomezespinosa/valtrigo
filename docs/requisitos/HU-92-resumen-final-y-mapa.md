# HU-92. Resumen final y mapa

# HU-92. Resumen final y mapa

Como jugador, quiero ver un resumen de mi partida al terminar el juego y poder consultar un mapa del pueblo, para saber lo que he conseguido y no perderme.

Criterios de aceptación:

- Resumen de la partida:
  - Aparece al cerrar con E el mensaje de final (HU-37), antes de los créditos finales (HU-88).
  - Se titula “Resumen de la partida” y muestra:
    - Días en Valtrigo: el día actual.
    - Monedas ganadas: todas las de la partida, contadas igual que en el resumen del día (HU-39).
    - Cosechas y peces: todos los de la partida.
    - Encargos completados: “N de 6”.
    - Misiones completadas: “N de 14”.
    - Páginas del diario: “N de 5”.
    - Puzles resueltos: “N de 3”.
  - Abajo pone “Pulsa E para continuar”. Con E empiezan los créditos finales.
  - Mientras se ve el resumen, la partida está detenida: el reloj no avanza.
  - Las partidas guardadas antes de esta historia empiezan a contar las monedas, las cosechas y los peces desde que se cargan.
- Mapa del pueblo:
  - Durante la partida, M abre el mapa del pueblo, salvo con un diálogo, un menú o un cuadro abiertos.
  - El mapa muestra las 10 zonas con su nombre, colocadas como están en el pueblo y unidas por los caminos y las puertas. La zona en la que está el jugador se ve resaltada en amarillo y con el texto “Estás aquí”.
  - Como el inventario (HU-13), el tiempo sigue y el personaje no se mueve. M o Escape cierran el mapa.
  - La tabla de controles (HU-33) incluye “Mapa: M”.
Escenario 1: Resumen al terminar

- Dado que el mensaje de final está visible
- Cuando el jugador lo cierra con E
- Entonces aparece “Resumen de la partida” con los días, las monedas, las cosechas, los peces, los encargos, las misiones, las páginas y los puzles
Escenario 2: Datos del resumen

- Dado que el jugador ha completado los 6 encargos, 2 misiones y ha encontrado 3 páginas del diario
- Cuando aparece el resumen de la partida
- Entonces pone “6 de 6” en encargos, “2 de 14” en misiones y “3 de 5” en páginas del diario
Escenario 3: Del resumen a los créditos

- Dado que el resumen de la partida está visible
- Cuando el jugador pulsa E
- Entonces empiezan los créditos finales
Escenario 4: Abrir el mapa

- Dado que el jugador está en la granja
- Cuando pulsa M
- Entonces aparece el mapa del pueblo con la granja resaltada y el texto “Estás aquí”
Escenario 5: Cerrar el mapa

- Dado que el mapa está abierto
- Cuando el jugador pulsa M o Escape
- Entonces el mapa se cierra
- Y el personaje puede moverse
Escenario 6: El tiempo sigue

- Dado que el mapa está abierto
- Cuando pasan unos segundos
- Entonces la hora del juego avanza
