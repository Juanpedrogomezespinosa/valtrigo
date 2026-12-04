# HU-90. Mundo vivo

# HU-90. Mundo vivo

Como jugador, quiero ver animales y oír el ambiente del pueblo, para sentir que Valtrigo está vivo.

Criterios de aceptación:

- Animales:
  - Granja: tres gallinas. Dos están dentro del cercado del granero y otra en la hierba de al lado del manzano.
  - Lago: cuatro ranas en la orilla.
  - Plaza: cinco mariposas, que solo están de día (de 06:00 a 19:59, igual que el sol de HU-80).
- Las gallinas caminan despacio, se paran y picotean el suelo. De noche (de 20:00 a 05:59) se quedan quietas.
- Las ranas se quedan quietas y, de vez en cuando, dan un saltito sin alejarse de su sitio.
- Las mariposas revolotean alrededor de las flores sin alejarse de ellas.
- Los animales son decorativos: no son obstáculos, no se puede hablar con ellos y no cambian nada de la partida.
- En las zonas exteriores (plaza, granja, lago, bosque y barrio) caen hojas otoñales de vez en cuando.
- Sonido ambiente en las zonas exteriores, a la vez que la música:
  - De día, pájaros. De noche, grillos. El cambio se hace a las 20:00 y a las 06:00, con un fundido.
  - En el lago, además, se oye el agua.
  - En las zonas interiores no hay sonido ambiente.
- El ambiente usa el volumen de efectos de las opciones (HU-29) y se silencia con “Silenciar” (HU-30). Se detiene al salir al menú principal y durante los créditos finales (HU-88).
Escenario 1: Gallinas en la granja

- Dado que es de día
- Cuando el jugador entra en la granja
- Entonces ve tres gallinas, dos de ellas dentro del cercado del granero
Escenario 2: Los animales no estorban

- Dado que el jugador está en la granja junto a una gallina
- Cuando camina hacia ella
- Entonces la atraviesa sin detenerse
Escenario 3: Mariposas solo de día

- Dado que el jugador está en la plaza
- Cuando son las 21:00
- Entonces no hay ninguna mariposa
Escenario 4: Ambiente de día y de noche

- Dado que el jugador está en la plaza a las 19:59
- Cuando dan las 20:00
- Entonces deja de oírse el ambiente de pájaros
- Y empieza el ambiente de grillos
Escenario 5: El agua del lago

- Dado que el jugador está en la plaza
- Cuando entra en el lago
- Entonces se oye el agua además del ambiente de pájaros o de grillos
Escenario 6: Interiores sin ambiente

- Dado que el jugador está en la plaza
- Cuando entra en su casa
- Entonces no se oye ningún sonido ambiente
Escenario 7: Ambiente silenciado

- Dado que el jugador ha activado “Silenciar” en las opciones
- Cuando está en una zona exterior
- Entonces no se oye el sonido ambiente
