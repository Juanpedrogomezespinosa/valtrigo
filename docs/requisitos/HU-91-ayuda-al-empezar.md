# HU-91. Ayuda al empezar

# HU-91. Ayuda al empezar

Como jugador que empieza, quiero recibir consejos en el momento justo, para aprender los controles sin tener que leer un manual.

Criterios de aceptación:

- Durante la partida aparecen consejos abajo a la izquierda, en un recuadro con el título “Consejo”. Cada uno se ve 6 segundos y solo una vez por partida:

  | Consejo | Cuándo aparece |
  |---|---|
  | “Muévete con las flechas o WASD. Escape abre la pausa.” | Al empezar a jugar una partida nueva |
  | “Pulsa E para hablar o interactuar.” | La primera vez que aparece el indicador “E” |
  | “Pulsa I para abrir el inventario.” | La primera vez que se recibe un objeto |
  | “Pulsa O para ver tus objetivos.” | La primera vez que se acepta un encargo |
  | “Pulsa M para ver el mapa del pueblo.” | La primera vez que se cambia de zona |
  | “Te queda poca energía: come algo o duerme en tu cama.” | La primera vez que la energía baja a 30 o menos |

- Si toca mostrar un consejo mientras se ve otro, espera a que termine el anterior. Con un diálogo, un menú o un cuadro abiertos, espera a que se cierren.
- Los consejos ya vistos se guardan con la partida. Una partida guardada antes de esta historia y las partidas de práctica (HU-61) los dan todos por vistos.
- Ver un consejo no cuenta como cambio sin guardar al salir al menú principal (HU-26).
Escenario 1: Primer consejo

- Dado que el jugador acaba de empezar una partida nueva
- Cuando aparece en su casa
- Entonces se ve el consejo “Muévete con las flechas o WASD. Escape abre la pausa.”
Escenario 2: El consejo desaparece

- Dado que se ve un consejo
- Cuando pasan 6 segundos
- Entonces el consejo ya no se ve
Escenario 3: Consejo al recibir un objeto

- Dado que el jugador no ha recibido todavía ningún objeto en esta partida
- Cuando recibe uno
- Entonces se ve el consejo “Pulsa I para abrir el inventario.”
Escenario 4: Solo una vez

- Dado que el jugador ya ha visto el consejo del inventario
- Cuando recibe otro objeto
- Entonces no vuelve a aparecer
Escenario 5: Se guardan con la partida

- Dado que el jugador ha visto el consejo del inventario y ha guardado la partida
- Cuando continúa la partida y recibe otro objeto
- Entonces no vuelve a aparecer
Escenario 6: Poca energía

- Dado que el jugador tiene 32 de energía y no ha visto el consejo de la energía
- Cuando su energía baja a 30
- Entonces se ve el consejo “Te queda poca energía: come algo o duerme en tu cama.”
Escenario 7: Partidas de práctica

- Dado que el jugador empieza una partida de práctica
- Cuando aparece en el pueblo
- Entonces no se ve ningún consejo
