# Bugs - solucionario (TestRail)

# Bugs - solucionario

Catálogo de los fallos que se siembran en el juego para el curso de testing manual. Documento para el profesor: es el solucionario, así que no hay que compartirlo con el alumnado. Los IDs (B-01, B-02...) se usan como referencia en TestRail y en los commits de la siembra (`B-XX: descripción breve del fallo (HU-YY)`).

## Reglas de la siembra

- **Ningún bug impide seguir jugando.** Todos tienen una forma de continuar: otro camino, otra fuente del objeto, recargar la partida o simplemente ignorarlo. Si al sembrar uno resulta que bloquea la partida, hay que cambiarlo.
- Cada bug incumple una historia de docs/requisitos/ y hace fallar al menos un test de esa historia (ver "Test que lo detecta"). Si el test sigue pasando, el bug no está bien sembrado.
- Cada bug es un cambio mínimo y va en su propio commit (skill siembra-bugs).
- Los bugs visuales se comparan con el glosario visual (docs/glosario/README.md), que muestra cada gráfico tal y como debe verse.

## Cómo leer cada entrada

- **Fallo:** lo que ve el jugador.
- **Cómo reproducirlo:** pasos desde una situación normal de juego.
- **Resultado esperado / Resultado real:** como en un caso de prueba.
- **Condición:** lo que tiene que darse para que aparezca (solo en los medios y difíciles).
- **Severidad:** impacto en el jugador. *Alta*: rompe una regla del juego o hace perder algo. *Media*: el juego sigue pero algo no funciona como debe. *Baja*: detalle visual o de comodidad.
- **Por qué está:** qué aprende a detectar el alumnado con este bug.
- **Cómo se siembra:** el cambio en el código, para quien lo introduce.
- **No bloquea porque:** por qué se puede seguir jugando.
- **Test que lo detecta:** el escenario de la historia que falla con el bug.

## Resumen

| ID | Fallo | Día y lugar | Historia | Dificultad | Severidad |
|---|---|---|---|---|---|
| B-01 | Se atraviesa la mesa de casa | Día 1, casa del jugador | HU-07 | Fácil | Baja |
| B-02 | Al entrar en la tienda se aparece lejos de la puerta | Día 1, tienda | HU-08 | Fácil | Media |
| B-03 | La Pala comprada no llega al inventario | Día 1-2, tienda | HU-17 | Fácil | Alta |
| B-04 | "Salir" → "No" cierra el juego | Menú principal | HU-05 | Fácil | Alta |
| B-17 | Un árbol de la plaza es rojo | Día 1, plaza | HU-69 | Fácil | Baja |
| B-18 | Bruno tiene aspecto de mujer | Día 3, bosque | HU-71 | Fácil | Baja |
| B-19 | La Manzana tiene el icono de la Calabaza | Día 1, inventario | HU-13 | Fácil | Baja |
| B-25 | Con pelo Rubio, el personaje sale castaño | Día 1, inicio de la partida | HU-68 | Fácil | Media |
| B-26 | Rosa tiene la piel oscura y el pelo negro | Día 1, plaza (de 12:00 a 19:00) | HU-71 | Fácil | Baja |
| B-27 | Lucía tiene aspecto de hombre | Día 1, barrio | HU-71 | Fácil | Baja |
| B-28 | El agua de la fuente es roja | Día 1, plaza | HU-75 | Fácil | Baja |
| B-29 | El alcalde está de espaldas | Día 1, plaza | HU-10 | Fácil | Baja |
| B-30 | En la tienda, la Regadera tiene el icono de la Pala | Día 1, tienda | HU-17 | Fácil | Baja |
| B-31 | La cama es verde | Día 1, casa del jugador | HU-24 | Fácil | Baja |
| B-32 | La tienda tiene el tejado rojo | Día 1, plaza | HU-17 | Fácil | Baja |
| B-05 | Vender 3 Semillas da 10 monedas, no 15 | Día 1-4, tienda | HU-18 | Medio | Media |
| B-06 | El encargo del alcalde no da la Manzana | Día 1, plaza | HU-20 | Medio | Media |
| B-07 | Oscurece a las 19:30, no a las 20:00 | Día 1-2, cualquier zona exterior | HU-23 | Medio | Baja |
| B-08 | Falta una licencia en los créditos | Menú principal | HU-35 | Medio | Baja |
| B-09 | El texto del granjero no se lee bien | Día 2, granja | HU-36 | Medio | Baja |
| B-20 | El retrato del granjero es el del alcalde | Día 2, granja | HU-10 | Medio | Baja |
| B-21 | La Sopa de setas no gasta el Nabo | Día 5, casa del jugador | HU-84 | Medio | Media |
| B-22 | La Regadera grande gasta tres riegos | Día 4-5, granja | HU-85 | Medio | Media |
| B-23 | Se puede beber de la fuente varias veces al día | Día 1, plaza | HU-75 | Medio | Media |
| B-10 | Guardar en el lago guarda la posición de la entrada | Día 3, lago | HU-04 | Difícil | Media |
| B-11 | La ayuda en las esquinas no funciona en el cercado | Día 2, granja | HU-07 | Difícil | Media |
| B-12 | La Manzana no sube la energía entre 90 y 99 | Día 2-3, cualquier zona | HU-14 | Difícil | Media |
| B-13 | El cofre 2 se puede volver a abrir | Día 5, torre | HU-12 | Difícil | Baja |
| B-14 | Silenciar, guardar y reanudar devuelve la música | Cualquier día, pausa | HU-30 | Difícil | Media |
| B-15 | Dormir con 20 de energía la deja en 50 | Día 2+, casa del jugador | HU-24 | Difícil | Media |
| B-16 | Tab deja el juego sin sonido ni teclado | Cualquier día | HU-30 | Difícil | Media |
| B-24 | Correr gasta la mitad de energía | Día 1+, cualquier zona | HU-76 | Difícil | Baja |

27 de los 32 bugs se pueden encontrar en los días 1 y 2 (unos 30 minutos de juego), para que dé tiempo a encontrarlos en una sesión de clase.

## Fáciles: visibles en los primeros minutos

### B-01 · Día 1, casa del jugador · HU-07

- **Fallo:** el personaje atraviesa la mesa de la casa.
- **Cómo reproducirlo:** en la casa del jugador, caminar hacia la mesa (a la derecha, junto a la silla) desde cualquier lado.
- **Resultado esperado:** el personaje se detiene junto a la mesa, como con cualquier mueble.
- **Resultado real:** el personaje pasa por encima de la mesa.
- **Severidad:** baja.
- **Por qué está:** es el primer fallo que se encuentra al explorar. Enseña a probar las colisiones de cada obstáculo por separado y no dar por hecho que, si un mueble funciona, funcionan todos.
- **Cómo se siembra:** quitar la casilla de la mesa de la capa `obstaculos` de la casa y dibujarla en la capa `suelo` (tools/generar-mapas.mjs, `casa()`, y volver a generar los mapas).
- **No bloquea porque:** atravesar un mueble no impide nada.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-07 el escenario "Mueble" (caminar hacia la mesa de la casa y detenerse junto a ella) antes de sembrar.

### B-02 · Día 1, puerta de la tienda · HU-08

- **Fallo:** al entrar en la tienda, el personaje aparece en la esquina de arriba a la izquierda y no junto a la puerta.
- **Cómo reproducirlo:** desde la plaza, cruzar la puerta de la tienda.
- **Resultado esperado:** el personaje aparece junto a la puerta, mirando hacia dentro.
- **Resultado real:** aparece en la otra punta de la tienda.
- **Severidad:** media.
- **Por qué está:** enseña a comprobar las transiciones entre zonas, que son de lo primero que falla en un juego, y a reportar con precisión dónde aparece el personaje.
- **Cómo se siembra:** mover el punto `llegada-plaza` de la tienda a la casilla libre (2, 2), en la esquina de arriba a la izquierda (tools/generar-mapas.mjs, `tienda()`, y volver a generar los mapas).
- **No bloquea porque:** la casilla de llegada es libre y se puede caminar hasta la vendedora o la puerta.
- **Test que lo detecta:** HU-08, escenario 1 ("Entrar a la tienda").

### B-03 · Día 1 o 2, tienda · HU-17

- **Fallo:** al comprar una Pala se descuentan 30 monedas, pero la Pala no aparece en el inventario.
- **Cómo reproducirlo:** con la tienda abierta y al menos 30 monedas, comprar una Pala y abrir el inventario con I.
- **Resultado esperado:** la Pala aparece en el inventario y el dinero baja 30 monedas.
- **Resultado real:** el dinero baja 30 monedas, pero la Pala no aparece.
- **Severidad:** alta (se pierde dinero).
- **Por qué está:** enseña a comprobar los dos lados de una transacción (lo que se paga y lo que se recibe) y no quedarse con el mensaje o el sonido de compra.
- **Cómo se siembra:** en `buy()` (src/systems/economy.ts), no llamar a `addItem` cuando el objeto es la Pala.
- **No bloquea porque:** hay una Pala gratis en el suelo de la granja, junto al granero.
- **Test que lo detecta:** HU-17, escenario 1 ("Compra correcta").

### B-04 · Menú principal · HU-05

- **Fallo:** al pulsar "Salir" y después "No", el juego se cierra en lugar de volver al menú.
- **Cómo reproducirlo:** en el menú principal, activar "Salir" y elegir "No".
- **Resultado esperado:** se cierra el cuadro y el menú queda con "Salir" seleccionada.
- **Resultado real:** aparece la pantalla de despedida, como si se hubiera elegido "Sí".
- **Severidad:** alta (hace justo lo contrario de lo que pide el jugador).
- **Por qué está:** enseña a probar todas las respuestas de un cuadro de confirmación, no solo la que se usa normalmente.
- **Cómo se siembra:** en `exit()` (src/scenes/MenuScene.ts), cerrar el juego con cualquier respuesta del cuadro de confirmación.
- **No bloquea porque:** la partida guardada no se toca; basta con recargar la página y pulsar "Continuar".
- **Test que lo detecta:** HU-05, escenario 2 ("Cancelar la salida").

### B-17 · Día 1, plaza · HU-69 · Bug visual

- **Fallo:** el árbol alto otoñal que hay al noreste de la casa del jugador (casillas 12, 6 y 12, 7 de la plaza) es rojo.
- **Cómo reproducirlo:** salir de la casa del jugador y mirar los árboles de la derecha.
- **Resultado esperado:** los árboles son verdes u otoñales (amarillos), como en el glosario ("Árbol alto verde" y "Árbol alto otoñal").
- **Resultado real:** uno de ellos es rojo.
- **Severidad:** baja.
- **Por qué está:** enseña a usar una referencia (el glosario) para reportar fallos visuales, y a describirlos con precisión: cuál es el árbol y dónde está.
- **Cómo se siembra:** en GameScene, al crear la capa de obstáculos de la plaza, teñir de rojo (`tint`) las casillas (12, 6) y (12, 7).
- **No bloquea porque:** solo cambia el color.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-69 la comprobación de que ninguna casilla de árbol está teñida (escenario 1, "del mismo color").

### B-18 · Día 3, bosque · HU-71 · Bug visual

- **Fallo:** Bruno, el leñador, tiene el aspecto de una mujer.
- **Cómo reproducirlo:** ir al bosque entre las 07:00 y las 19:00 y buscar a Bruno.
- **Resultado esperado:** Bruno se ve como en el glosario (personaje "Bruno").
- **Resultado real:** se ve con la hoja de otro personaje, una mujer, aunque su nombre y su retrato son los de Bruno.
- **Severidad:** baja.
- **Por qué está:** enseña a comprobar que lo que se ve coincide con lo que se dice (nombre y retrato frente al sprite) usando el glosario.
- **Cómo se siembra:** en GameScene (`addNpc`), usar para Bruno la hoja de la vendedora.
- **No bloquea porque:** Bruno sigue hablando y dando sus misiones.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-71 la comprobación de que cada vecino usa su propia hoja (escenario 3, "Bruno en el bosque").

### B-19 · Día 1, inventario · HU-13 · Bug visual

- **Fallo:** la Manzana se ve con el icono de la Calabaza en el inventario.
- **Cómo reproducirlo:** conseguir una Manzana (recompensa del encargo del alcalde o del manzano) y abrir el inventario.
- **Resultado esperado:** la Manzana tiene su icono rojo, como en el glosario.
- **Resultado real:** tiene el icono de la Calabaza, aunque el nombre dice "Manzana".
- **Severidad:** baja.
- **Por qué está:** enseña a revisar que cada objeto muestra su propio icono y a no fiarse solo del texto.
- **Cómo se siembra:** en InventoryScene, usar `objeto-calabaza` como textura cuando el objeto es la Manzana.
- **No bloquea porque:** la Manzana funciona igual.
- **Test que lo detecta:** HU-13, escenario 1 ("Abrir el inventario con objetos").

### B-25 · Día 1, inicio de la partida · HU-68 · Bug visual

- **Fallo:** si en "¿Cómo eres?" se elige el pelo Rubio, el personaje aparece en la partida con el pelo castaño. La vista previa de la pantalla sí lo muestra rubio.
- **Cómo reproducirlo:** empezar una partida nueva, elegir "Pelo: Rubio" (con cualquier género y piel), confirmar y mirar al personaje.
- **Resultado esperado:** el personaje tiene el pelo rubio, como en la vista previa.
- **Resultado real:** tiene el pelo castaño. Con los demás colores de pelo sale bien.
- **Severidad:** media (es lo primero que personaliza el jugador).
- **Por qué está:** enseña a comprobar que lo que se elige en una pantalla se mantiene después, y a probar todas las opciones de una lista, no solo la primera o la que viene por defecto.
- **Cómo se siembra:** en GameScene, al crear el personaje, usar el pelo castaño cuando el elegido es el rubio.
- **No bloquea porque:** solo cambia el aspecto.
- **Test que lo detecta:** HU-68, escenario 1 ("Elegir el aspecto"), que elige pelo rubio.

### B-26 · Día 1, plaza o lago · HU-71 · Bug visual

- **Fallo:** Rosa tiene la piel oscura y el pelo negro, aunque en el glosario y en su retrato es rubia y de piel clara.
- **Cómo reproducirlo:** buscar a Rosa (en el lago de 06:00 a 12:00 o en la plaza de 12:00 a 19:00) y compararla con el glosario y con su retrato al hablar con ella.
- **Resultado esperado:** Rosa se ve como en el glosario.
- **Resultado real:** tiene los colores de piel y de pelo de Lucía.
- **Severidad:** baja.
- **Por qué está:** enseña a usar el glosario como referencia y a fijarse en detalles de color, no solo en la forma.
- **Cómo se siembra:** recolorear public/assets/sprites/personajes/rosa.png con la piel y el pelo de Lucía (#f1c471 → #4e484a, #d78b4a → #3b3643, #ef914f → #a3754e y #d14b34 → #965340). El retrato no se cambia.
- **No bloquea porque:** Rosa funciona igual.
- **Test que lo detecta:** ninguno (los tests no miran los colores de los NPC).

### B-27 · Día 1, barrio · HU-71 · Bug visual

- **Fallo:** Lucía tiene el aspecto de un hombre: usa el dibujo de Pedro, el visitante de la feria.
- **Cómo reproducirlo:** ir al barrio entre las 07:00 y las 12:00 y hablar con el personaje que dice ser Lucía.
- **Resultado esperado:** Lucía se ve como en el glosario.
- **Resultado real:** se ve como Pedro, con su nombre y su retrato de Lucía. El día 7 hay dos "Pedros" en la feria.
- **Severidad:** baja.
- **Por qué está:** como B-18, enseña a cruzar nombre, retrato y aspecto de un personaje.
- **Cómo se siembra:** en GameScene (`addNpc`), usar para Lucía la hoja de Pedro.
- **No bloquea porque:** Lucía sigue hablando y dando sus misiones.
- **Test que lo detecta:** ninguno (los tests no miran la hoja de los NPC).

### B-28 · Día 1, plaza · HU-75 · Bug visual

- **Fallo:** el agua de la fuente de la plaza es roja.
- **Cómo reproducirlo:** ir al centro de la plaza y mirar la fuente.
- **Resultado esperado:** el agua es azul, como en el glosario ("Fuente de la plaza").
- **Resultado real:** toda la fuente se ve teñida de rojo.
- **Severidad:** baja.
- **Por qué está:** fallo visual muy evidente para empezar a practicar el reporte de fallos visuales.
- **Cómo se siembra:** en GameScene, al crear la capa de obstáculos de la plaza, teñir de rojo la casilla (17, 16).
- **No bloquea porque:** la fuente funciona igual.
- **Test que lo detecta:** ninguno.

### B-29 · Día 1, plaza · HU-10 · Bug visual

- **Fallo:** el alcalde está de espaldas: mira hacia arriba en lugar de hacia abajo.
- **Cómo reproducirlo:** salir a la plaza y buscar al alcalde.
- **Resultado esperado:** los NPC están quietos y miran hacia abajo, hacia el jugador.
- **Resultado real:** el alcalde se ve de espaldas, también mientras habla.
- **Severidad:** baja.
- **Por qué está:** enseña a comparar un personaje con los demás: todos miran hacia abajo menos uno.
- **Cómo se siembra:** en GameScene (`addNpc`), usar el fotograma 1 (mirando hacia arriba) para el alcalde.
- **No bloquea porque:** se puede hablar con él igual.
- **Test que lo detecta:** ninguno.

### B-30 · Día 1, tienda · HU-17 · Bug visual

- **Fallo:** en la tienda, la Regadera aparece con el icono de la Pala.
- **Cómo reproducirlo:** abrir la tienda y mirar los iconos de "Comprar" (o de "Vender", si se tiene una Regadera).
- **Resultado esperado:** cada objeto tiene su icono, como en el glosario.
- **Resultado real:** la Regadera y la Pala tienen el mismo icono. En el inventario la Regadera se ve bien.
- **Severidad:** baja.
- **Por qué está:** enseña a revisar una lista entera y a comparar el mismo objeto en dos pantallas distintas (tienda e inventario).
- **Cómo se siembra:** en `refresh()` (src/scenes/ShopScene.ts), usar `objeto-pala` como icono de la Regadera.
- **No bloquea porque:** se compra y se vende igual.
- **Test que lo detecta:** ninguno (HU-17 solo comprueba el icono de la Pala).

### B-31 · Día 1, casa del jugador · HU-24 · Bug visual

- **Fallo:** la cama de la casa es verde.
- **Cómo reproducirlo:** entrar en la casa del jugador.
- **Resultado esperado:** la cama es roja, como en el glosario.
- **Resultado real:** la cama es verde.
- **Severidad:** baja.
- **Por qué está:** fallo visual evidente en el primer interior que se visita.
- **Cómo se siembra:** en GameScene (`addBed`), teñir de verde la imagen de la cama.
- **No bloquea porque:** se puede dormir igual.
- **Test que lo detecta:** ninguno.

### B-32 · Día 1, plaza · HU-17 · Bug visual

- **Fallo:** la tienda tiene el tejado rojo, como las casas, en lugar de gris.
- **Cómo reproducirlo:** ir al este de la plaza y mirar la tienda.
- **Resultado esperado:** la tienda tiene el tejado gris, como en el glosario ("Tienda").
- **Resultado real:** tiene el tejado rojo y se confunde con una casa.
- **Severidad:** baja (puede costar encontrar la tienda).
- **Por qué está:** enseña a comparar edificios con la referencia y a pensar en el efecto en el jugador (encontrar la tienda).
- **Cómo se siembra:** en tools/generar-mapas.mjs (`BUILDINGS.tienda`), usar las casillas del tejado de la casa y volver a generar los mapas.
- **No bloquea porque:** la puerta y la tienda funcionan igual.
- **Test que lo detecta:** ninguno.

## Medios: requieren comprobar un valor o un momento

### B-05 · Día 1 a 4, tienda · HU-18

- **Fallo:** al vender 3 Semillas (5 monedas cada una) se reciben 10 monedas, no 15.
- **Cómo reproducirlo:** tener 3 Semillas, venderlas una a una en la pestaña "Vender" y revisar el dinero.
- **Resultado esperado:** el dinero sube 15 monedas.
- **Resultado real:** sube 10: la tercera venta no da dinero.
- **Severidad:** media.
- **Por qué está:** enseña a hacer las cuentas en vez de fiarse de que "el dinero ha subido", y a probar acciones repetidas, no solo una.
- **Cómo se siembra:** en `sellOne()` (src/systems/economy.ts), no sumar el precio cuando a la casilla le quedan exactamente 3 unidades antes de vender. Con 3 Semillas, la primera venta no da dinero; con 5, la tercera.
- **No bloquea porque:** solo se pierden 5 monedas.
- **Test que lo detecta:** HU-18, escenario 2 ("Venta de varias unidades").

### B-06 · Día 1, plaza, con el alcalde · HU-20

- **Fallo:** al entregar la Carta del alcalde se reciben las 50 monedas, pero no la Manzana.
- **Cómo reproducirlo:** completar el encargo 1 y revisar el inventario.
- **Resultado esperado:** 50 monedas y 1 Manzana, con el aviso "Recibiste Manzana de parte del alcalde".
- **Resultado real:** solo las 50 monedas; el aviso sí aparece.
- **Severidad:** media.
- **Por qué está:** enseña a contrastar el aviso con el estado real (el inventario) y a revisar todas las partes de una recompensa.
- **Cómo se siembra:** en `completeQuest()` (src/systems/quests.ts), no añadir los objetos de la recompensa del encargo 1.
- **No bloquea porque:** el manzano de la granja da Manzanas cada dos días.
- **Test que lo detecta:** HU-20, escenario 1 ("Completar el encargo").

### B-07 · Día 1 o 2, cualquier zona exterior · HU-23

- **Fallo:** la pantalla empieza a oscurecerse a las 19:30, no a las 20:00.
- **Cómo reproducirlo:** esperar en una zona exterior hasta las 19:30 y mirar la pantalla.
- **Resultado esperado:** a las 19:59 la luz es normal; a las 20:00 empieza a oscurecer.
- **Resultado real:** ya está oscureciendo a las 19:30.
- **Severidad:** baja.
- **Por qué está:** enseña a probar los momentos límite de una regla de tiempo (justo antes y justo después).
- **Cómo se siembra:** en `darkness()` (src/systems/time.ts), empezar el atardecer a las 19:30.
- **No bloquea porque:** solo cambia la luz.
- **Test que lo detecta:** HU-23, escenario 2 ("Antes del atardecer").

### B-08 · Menú principal, créditos · HU-35

- **Fallo:** en los créditos falta la licencia de Ninja Adventure.
- **Cómo reproducirlo:** abrir "Créditos" en el menú principal y revisar la lista de recursos.
- **Resultado esperado:** cada recurso externo aparece con su autor y su licencia.
- **Resultado real:** Ninja Adventure aparece sin licencia.
- **Severidad:** baja (pero es un incumplimiento legal en un juego publicado).
- **Por qué está:** enseña que los textos legales también se prueban, comparándolos con la lista de recursos usados.
- **Cómo se siembra:** dejar vacía la licencia de Ninja Adventure en src/data/credits.json (se ve "Pixel-boy y AAA · " sin nada detrás).
- **No bloquea porque:** no afecta a la partida.
- **Test que lo detecta:** HU-35, escenario 2 ("Contenido de los créditos").

### B-09 · Día 2, granja · HU-36

- **Fallo:** el texto de los diálogos del granjero tiene un contraste de 3:1, por debajo del mínimo de 4,5:1.
- **Cómo reproducirlo:** hablar con el granjero y medir el contraste del texto con una herramienta (por ejemplo, un cuentagotas y una calculadora de contraste WCAG).
- **Resultado esperado:** contraste de 4,5:1 o más, como el resto de textos.
- **Resultado real:** el texto gris claro sobre el fondo del cuadro se lee mal (unos 3:1).
- **Severidad:** baja.
- **Por qué está:** introduce las pruebas de accesibilidad y la medición objetiva frente a "a mí se me lee bien".
- **Cómo se siembra:** en `showLine()` (src/scenes/DialogScene.ts), usar el gris #707070 (2,99:1 sobre el fondo del cuadro) cuando habla el granjero.
- **No bloquea porque:** el texto se sigue pudiendo leer, aunque cuesta.
- **Test que lo detecta:** HU-36, escenario 1 ("Contraste en diálogos"), que habla con el granjero.

### B-20 · Día 2, granja · HU-10 · Bug visual

- **Fallo:** al hablar con el granjero, el retrato del cuadro de diálogo es el del alcalde.
- **Cómo reproducirlo:** hablar con el granjero y comparar el retrato con el glosario ("Retratos").
- **Resultado esperado:** el retrato del granjero.
- **Resultado real:** el retrato del alcalde, con el nombre "Granjero" encima.
- **Severidad:** baja.
- **Por qué está:** enseña a revisar cada parte de una pantalla (nombre, retrato y texto) y a cruzar datos entre personajes.
- **Cómo se siembra:** en GameScene (`talkTo`), usar `retrato-alcalde` como retrato del granjero.
- **No bloquea porque:** el diálogo funciona igual.
- **Test que lo detecta:** HU-10, escenario 1 ("Iniciar un diálogo").

### B-21 · Día 5, casa del jugador · HU-84

- **Fallo:** al cocinar una Sopa de setas se gastan las 2 Setas, pero no el Nabo.
- **Cómo reproducirlo:** con 2 Setas y 1 Nabo, cocinar una Sopa de setas en el fogón y revisar el inventario.
- **Resultado esperado:** desaparecen las 2 Setas y el Nabo, y aparece 1 Sopa de setas.
- **Resultado real:** el Nabo sigue en el inventario.
- **Severidad:** media (se puede cocinar más de lo que se debería).
- **Por qué está:** los fallos que benefician al jugador también son fallos. Enseña a revisar cada ingrediente de una receta, no solo el resultado.
- **Cómo se siembra:** en `cook()` (src/systems/cooking.ts), no quitar el último ingrediente (el Nabo) cuando el plato es la Sopa de setas.
- **No bloquea porque:** sobra un Nabo.
- **Test que lo detecta:** HU-84, escenario 2 ("Cocinar").

### B-22 · Día 4 o 5, granja · HU-85

- **Fallo:** con la Regadera grande, regar tres parcelas gasta 12 de energía en vez de 4.
- **Cómo reproducirlo:** comprar la Regadera grande, sembrar tres parcelas seguidas y regar la del medio.
- **Resultado esperado:** se riegan las tres y la energía baja 4.
- **Resultado real:** se riegan las tres y la energía baja 12.
- **Severidad:** media (la mejora es peor de lo que promete).
- **Por qué está:** enseña a comprobar que una mejora hace exactamente lo que anuncia, midiendo el antes y el después.
- **Cómo se siembra:** en GameScene (`workPlot`), gastar un riego más (`work('water')`) por cada parcela de los lados que se riega.
- **No bloquea porque:** solo se gasta más energía; se recupera durmiendo o comiendo.
- **Test que lo detecta:** HU-85, escenario 6 ("Regadera grande").

### B-23 · Día 1, plaza · HU-75

- **Fallo:** "Beber" en la fuente recupera energía todas las veces, no solo una al día.
- **Cómo reproducirlo:** beber de la fuente, gastar algo de energía y volver a beber el mismo día.
- **Resultado esperado:** la segunda vez aparece "Ya has bebido hoy" y la energía no sube.
- **Resultado real:** la energía vuelve a subir 15.
- **Severidad:** media (energía infinita).
- **Por qué está:** enseña a repetir una acción que tiene un límite ("una vez al día") para comprobar que el límite existe.
- **Cómo se siembra:** en `drink()` (src/systems/fountain.ts), no comprobar `fountainDay`.
- **No bloquea porque:** solo da ventaja.
- **Test que lo detecta:** HU-75, escenario 2 ("Beber dos veces el mismo día").

## Difíciles: solo aparecen con una condición concreta

### B-10 · Día 3, lago · HU-04

- **Fallo:** al guardar desde la pausa estando en el lago, se guarda la posición de la entrada del lago (al norte, junto al camino de la plaza) en vez de la del personaje. Al continuar la partida, el personaje aparece en la entrada.
- **Condición:** guardar desde la pausa estando en el lago.
- **Cómo reproducirlo:** en el lago, ir a un sitio lejos de la entrada (por ejemplo, la orilla del este), abrir la pausa, "Guardar partida", salir al menú principal y pulsar "Continuar".
- **Resultado esperado:** el personaje aparece donde se guardó.
- **Resultado real:** aparece en la entrada del lago. Además, justo después de guardar, "Salir al menú principal" pregunta por cambios sin guardar, porque la partida guardada no coincide con la actual.
- **Severidad:** media.
- **Por qué está:** enseña a probar el guardado en distintas zonas y a comprobarlo cargando la partida, no solo mirando el mensaje "Partida guardada".
- **Cómo se siembra:** en `saveGame()` (src/scenes/PauseScene.ts), guardar la posición (15, 1) cuando la zona es el lago.
- **No bloquea porque:** el personaje aparece en una casilla libre del lago y puede ir a donde estaba.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-04 el escenario "Guardar en el lago y continuar".

### B-11 · Día 2, granja · HU-07

- **Fallo:** en la entrada del cercado del granero, la ayuda en las esquinas no funciona: si el personaje llega un poco desviado, se queda parado contra el muro.
- **Condición:** llegar a la entrada del cercado sin estar alineado con ella.
- **Cómo reproducirlo:** en la granja, caminar hacia arriba hacia la entrada del cercado (casilla 6, 9) desde un poco a la izquierda.
- **Resultado esperado:** el personaje se desliza de lado hasta alinearse y entra (HU-07, ayuda en las esquinas).
- **Resultado real:** se queda parado contra el muro hasta que el jugador se alinea a mano.
- **Severidad:** media.
- **Por qué está:** enseña a probar el mismo comportamiento en varios sitios: en otros huecos la ayuda funciona y en este no.
- **Cómo se siembra:** en `cornerSlide()` (src/entities/Player.ts), no buscar hueco cuando la zona es la granja.
- **No bloquea porque:** alineándose a mano se entra; además, el cercado es opcional.
- **Test que lo detecta:** HU-07, escenario 5 ("Hueco estrecho").

### B-12 · Día 2 o 3, cualquier zona · HU-14

- **Fallo:** al usar una Manzana con la energía entre 90 y 99, la Manzana se gasta pero la energía no sube.
- **Condición:** energía entre 90 y 99.
- **Cómo reproducirlo:** con 95 de energía, usar una Manzana desde el inventario.
- **Resultado esperado:** la energía sube hasta 100 (sin pasarse).
- **Resultado real:** la Manzana desaparece y la energía sigue en 95.
- **Severidad:** media (se pierde un objeto).
- **Por qué está:** ejercicio de valores límite: con 60 funciona, con 100 no se gasta, y el fallo está en la franja intermedia.
- **Cómo se siembra:** en `useSlot()` (src/systems/inventory.ts), no sumar energía cuando la que se tiene es 90 o más.
- **No bloquea porque:** solo se pierde una Manzana.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-14 el escenario "Energía casi al máximo" (95 → 100).

### B-13 · Día 5, torre de la relojera · HU-12

- **Fallo:** el cofre 2 se puede volver a abrir y da otro Péndulo de oro.
- **Condición:** salir de la torre menos de 3 segundos después de abrir el cofre.
- **Cómo reproducirlo:** abrir el cofre 2 del almacén de la torre, salir corriendo por la puerta y volver a entrar.
- **Resultado esperado:** el cofre sigue abierto y vacío.
- **Resultado real:** el cofre está cerrado y se puede abrir otra vez.
- **Severidad:** baja.
- **Por qué está:** enseña que los fallos de tiempo (condiciones de carrera) solo aparecen si se prueba deprisa.
- **Cómo se siembra:** en GameScene (`addChest`), anotar el cofre 2 en `openedChests` con un temporizador de 3 segundos de la escena. Al cambiar de zona la escena se reinicia y el temporizador se pierde.
- **No bloquea porque:** solo se obtiene un Péndulo de más.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-12 el escenario "Salir justo después de abrir un cofre".

### B-14 · Cualquier día, pausa · HU-30

- **Fallo:** al silenciar, guardar desde la pausa y reanudar, la música vuelve a sonar.
- **Condición:** guardar desde la pausa con el sonido silenciado.
- **Cómo reproducirlo:** activar "Silenciar" en las opciones, abrir la pausa, "Guardar partida" y "Continuar".
- **Resultado esperado:** el juego sigue en silencio.
- **Resultado real:** la música vuelve a sonar (y la opción sigue diciendo que está silenciado).
- **Severidad:** media.
- **Por qué está:** enseña a combinar opciones (silencio + guardado) en lugar de probarlas por separado.
- **Cómo se siembra:** en `saveGame()` (src/scenes/PauseScene.ts), quitar el silencio de Phaser (`this.sound.mute = false`) al guardar.
- **No bloquea porque:** se puede volver a silenciar.
- **Test que lo detecta:** ninguno todavía. Propuesta: añadir a HU-30 el escenario "Silencio después de guardar".

### B-15 · Día 2 en adelante, casa del jugador · HU-24

- **Fallo:** al dormir con la energía a 20 o menos, la energía sube a 50, no a 100.
- **Condición:** dormir en la cama con 20 de energía o menos.
- **Cómo reproducirlo:** gastar energía trabajando hasta 20 o menos y dormir en la cama.
- **Resultado esperado:** al día siguiente la energía es 100.
- **Resultado real:** es 50.
- **Severidad:** media.
- **Por qué está:** valores límite y estados: con energía alta parece funcionar, el fallo solo aparece si se llega cansado.
- **Cómo se siembra:** en `wakeUp()` (src/systems/sleep.ts), poner 50 si la energía de la partida de la que se parte (la del momento de acostarse) era 20 o menos.
- **No bloquea porque:** 50 de energía bastan para trabajar, y se puede comer.
- **Test que lo detecta:** HU-24, escenario 4 ("Energía baja").

### B-16 · Cualquier día y zona · HU-30

- **Fallo:** al pulsar Tab, el juego se queda sin música ni efectos y deja de responder al teclado hasta que se hace clic en él.
- **Condición:** pulsar Tab durante la partida o en un menú.
- **Cómo reproducirlo:** pulsar Tab y después intentar moverse.
- **Resultado esperado:** Tab no hace nada.
- **Resultado real:** el foco pasa a la barra del navegador; el juego pierde el sonido y el teclado.
- **Severidad:** media.
- **Por qué está:** fallo real encontrado al jugar. Enseña a probar teclas que el juego no usa y la integración con el navegador.
- **Cómo se siembra:** quitar en main.ts el listener que anula la acción por defecto de Tab.
- **No bloquea porque:** un clic en el juego lo recupera.
- **Test que lo detecta:** HU-30, escenario 4 ("Tecla Tab").

### B-24 · Día 1 en adelante, cualquier zona · HU-76

- **Fallo:** correr gasta 1 punto de energía cada 6 segundos, no cada 3.
- **Condición:** correr (Mayús) durante un rato y medir.
- **Cómo reproducirlo:** activar correr con 100 de energía, correr 30 segundos seguidos con un cronómetro y mirar la energía.
- **Resultado esperado:** unos 10 puntos menos.
- **Resultado real:** unos 5 puntos menos.
- **Severidad:** baja.
- **Por qué está:** un fallo que solo se ve midiendo con cuidado. Enseña a cronometrar y a comparar con el requisito en lugar de "parece que gasta".
- **Cómo se siembra:** en GameScene (`spendRunningEnergy`), usar 6000 ms en vez de `RUN_ENERGY_MS` (3000).
- **No bloquea porque:** solo da ventaja.
- **Test que lo detecta:** HU-76, escenario 2 ("Correr gasta energía").

## Versión del sprint 2 (valtrigo-sembrado-sprint-2)

Versión para el sprint 2, en la rama `valtrigo-sembrado-sprint-2`. El planteamiento y el reparto están en docs/bugs-sprint-2.md.

- **Bugs heredados:** B-03, B-05, B-10, B-12, B-13, B-15 y B-24. Se siembran como en valtrigo-sembrado; sus fichas están más arriba.
- **Bugs nuevos y regresiones:** de B-33 a B-52, con sus fichas a continuación.
- **Sin test que los detecte:** B-43, B-44, B-46, B-51 y B-52. Se comprobaron a mano con un test provisional, como B-01 y de B-10 a B-18. Las historias no se cambian, porque ya están en Jira.

### Nuevos (historias del sprint 2)

### B-33 · Día 2, granja · HU-42

- **Fallo:** al sembrar, la semilla no se gasta.
- **Cómo reproducirlo:** con una parcela cavada y 1 Semilla, pulsar E junto a la parcela, elegir la Semilla y abrir el inventario.
- **Resultado esperado:** la parcela queda sembrada y la Semilla desaparece del inventario.
- **Resultado real:** la parcela queda sembrada y la Semilla sigue en el inventario.
- **Severidad:** media (rompe la economía del huerto).
- **Por qué está:** enseña a comprobar todos los efectos de una acción, no solo el que se ve en pantalla.
- **Cómo se siembra:** en GameScene (`workPlot`, al elegir la semilla), no llamar a `removeItem`.
- **No bloquea porque:** solo da ventaja.
- **Test que lo detecta:** HU-42, escenario 1 ("Sembrar").

### B-34 · Días 1 a 3, granja · HU-45

- **Fallo:** el manzano vuelve a tener fruta al día siguiente de recogerla.
- **Cómo reproducirlo:** recoger la Manzana del manzano, dormir y volver a la granja al día siguiente.
- **Resultado esperado:** el manzano sigue sin fruta (da una nueva cada 2 días).
- **Resultado real:** el manzano ya tiene una Manzana.
- **Condición:** que haya pasado un solo día desde que se recogió.
- **Severidad:** baja.
- **Por qué está:** obliga a probar un requisito que depende del paso de los días, durante varios días.
- **Cómo se siembra:** en src/systems/farm.ts, `APPLE_REGROW_DAYS` vale 1 en vez de 2.
- **No bloquea porque:** solo da ventaja.
- **Test que lo detecta:** HU-45, escenarios 2 ("Vuelve a dar fruta") y 3 ("Todavía sin fruta").

### B-35 · Día 3, bosque · HU-50

- **Fallo:** se puede talar un tronco sin Hacha.
- **Cómo reproducirlo:** sin Hacha en el inventario, pulsar E junto a un tronco del bosque.
- **Resultado esperado:** aparece "Necesitas un Hacha" y el tronco sigue ahí.
- **Resultado real:** se recibe 1 Leña, se gastan 10 de energía y el tronco desaparece.
- **Severidad:** media.
- **Por qué está:** enseña a probar el caso negativo (sin la herramienta), que es el que se suele olvidar.
- **Cómo se siembra:** en GameScene (`addForageSpot`), quitar la comprobación de la herramienta.
- **No bloquea porque:** solo da ventaja.
- **Test que lo detecta:** HU-50, escenario 3 ("Sin Hacha").

### B-36 · Día 2 o 3, lago, de 06:00 a 10:00 · HU-49

- **Fallo:** "Has pescado un Trucha de 34 cm".
- **Cómo reproducirlo:** pescar una Trucha (pica de 06:00 a 10:00).
- **Resultado esperado:** "Has pescado una Trucha de 34 cm".
- **Resultado real:** "Has pescado un Trucha de 34 cm".
- **Severidad:** baja.
- **Por qué está:** un fallo de texto que el requisito escribe literalmente. Enseña a comparar los mensajes palabra por palabra.
- **Cómo se siembra:** en src/data/fish.json, el `article` de la Trucha es "un".
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** HU-49, escenario 1 ("Por la mañana"). También HU-60, escenarios 3 y 7.

### B-37 · Día 2 en adelante, lago · HU-48

- **Fallo:** al tirar antes de tiempo aparece "Has tirado demasiado tarde".
- **Cómo reproducirlo:** lanzar la caña y pulsar E antes de que aparezca "¡Pica!".
- **Resultado esperado:** "Has tirado demasiado pronto".
- **Resultado real:** "Has tirado demasiado tarde".
- **Severidad:** baja (el mensaje engaña al jugador).
- **Por qué está:** el mensaje dice lo contrario de lo que pasa. Enseña a leer los mensajes y no solo comprobar que aparece uno.
- **Cómo se siembra:** en GameScene (`reel`), cambiar el texto.
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** HU-48, escenario 3 ("Demasiado pronto").

### B-38 · Día 2 en adelante, casa del jugador · HU-39

- **Fallo:** en el resumen del día, las cosechas y los peces están intercambiados.
- **Cómo reproducirlo:** pescar 2 peces y cosechar 1 parcela el mismo día, y dormir en la cama.
- **Resultado esperado:** "Cosechas: 1" y "Peces: 2".
- **Resultado real:** "Cosechas: 2" y "Peces: 1".
- **Condición:** que las dos cifras sean distintas. Con 0 y 0 no se nota.
- **Severidad:** baja.
- **Por qué está:** enseña a preparar los datos de la prueba para que un fallo se pueda ver.
- **Cómo se siembra:** en DaySummaryScene, intercambiar `stats.harvests` y `stats.fish`.
- **No bloquea porque:** es solo información.
- **Test que lo detecta:** HU-39, escenario 1 ("Ver el resumen").

### B-39 · Cualquier día · HU-80

- **Fallo:** la barra de energía sigue verde entre 26 y 50.
- **Cómo reproducirlo:** gastar energía hasta tener entre 26 y 50 y mirar la barra.
- **Resultado esperado:** la barra es amarilla de 26 a 50.
- **Resultado real:** sigue verde hasta 26 y pasa directamente a roja en 25.
- **Condición:** energía entre 26 y 50.
- **Severidad:** baja.
- **Por qué está:** práctica de valores límite (51, 50, 26 y 25).
- **Cómo se siembra:** en HudScene (`energyColor`), comparar el verde con 25 en vez de con 50.
- **No bloquea porque:** es solo el color.
- **Test que lo detecta:** HU-80, escenario 5 ("Barra de energía amarilla").

### B-40 · Día 2, granja · HU-43 · Bug visual

- **Fallo:** una parcela regada no se ve más oscura.
- **Cómo reproducirlo:** con una Regadera, regar una parcela sembrada.
- **Resultado esperado:** la parcela se ve más oscura hasta el día siguiente.
- **Resultado real:** se gasta la energía y la parcela queda regada (crece al día siguiente), pero se ve igual que antes.
- **Severidad:** baja.
- **Por qué está:** el estado es correcto, pero no se ve. Enseña a comprobar también la parte visual que pide la historia.
- **Cómo se siembra:** en GameScene (`refreshPlot`), no aplicar `WATERED_TINT`.
- **No bloquea porque:** el cultivo crece igual y el indicador "E" no aparece sobre las parcelas ya regadas.
- **Test que lo detecta:** HU-43, escenario 1 ("Regar").

### B-41 · Día 1 en adelante, cualquier zona · HU-81

- **Fallo:** al cruzar una puerta corriendo, se llega andando.
- **Cómo reproducirlo:** activar correr con Mayús y cruzar cualquier puerta.
- **Resultado esperado:** en la nueva zona sigue corriendo.
- **Resultado real:** en la nueva zona anda. Hay que volver a pulsar Mayús.
- **Severidad:** baja.
- **Por qué está:** enseña a comprobar que un estado se mantiene al cambiar de zona.
- **Cómo se siembra:** en GameScene (`create`), llamar a `setRunning(false)`.
- **No bloquea porque:** basta con volver a pulsar Mayús.
- **Test que lo detecta:** HU-81, escenario 5 ("Al cambiar de zona").

### B-42 · Día 1 en adelante, casa del jugador · HU-82

- **Fallo:** en "¿Dormir?", la E no confirma.
- **Cómo reproducirlo:** pulsar E junto a la cama, elegir "Sí" con las flechas y pulsar E.
- **Resultado esperado:** el personaje duerme, igual que con Enter.
- **Resultado real:** no pasa nada. Solo funciona Enter (o el clic).
- **Severidad:** baja.
- **Por qué está:** HU-82 enumera todas las pantallas en las que E confirma. Enseña a recorrer la lista completa y no probar solo una.
- **Cómo se siembra:** en GameScene (`askToSleep`), llamar a `showConfirmDialog` sin `withE`.
- **No bloquea porque:** Enter sí confirma.
- **Test que lo detecta:** HU-82, escenario 3 ("Dormir con E").

### B-43 · Día 2, plaza (tablón) · HU-54

- **Fallo:** el pedido del día 2 paga 10 monedas en vez de 15.
- **Cómo reproducirlo:** el día 2, aceptar "Moras para la mermelada", recoger 2 Moras en el bosque y entregarlas en el tablón.
- **Resultado esperado:** el dinero sube 15 monedas (lo que anuncia el tablón y dice HU-54).
- **Resultado real:** sube 10.
- **Condición:** solo el pedido "Moras para la mermelada" (días 2 y 8).
- **Severidad:** media (se pierde dinero).
- **Por qué está:** el tablón anuncia bien la recompensa. Enseña a comprobar lo que se cobra, no lo que se promete.
- **Cómo se siembra:** en `deliverOrder()` (src/systems/orders.ts), restar 5 monedas a ese pedido.
- **No bloquea porque:** solo se pierden 5 monedas.
- **Test que lo detecta:** ninguno (HU-54 no prueba el pedido del día 2).

### B-44 · Día 1 o 2, granja · HU-12

- **Fallo:** el cartel de la granja muestra el texto del cartel del lago.
- **Cómo reproducirlo:** pulsar E junto al cartel de la entrada de la granja.
- **Resultado esperado:** su texto ("Granja de Valtrigo...").
- **Resultado real:** "Lago de Valtrigo. Prohibido bañarse...".
- **Severidad:** baja (se pierde la pista del cofre 1 y de la Pala).
- **Por qué está:** enseña a comprobar que el contenido corresponde al sitio, no solo que el cartel se abre.
- **Cómo se siembra:** en GameScene (`addSign`), usar el texto `lago` para el cartel `granja`.
- **No bloquea porque:** la Pala está a la vista junto al granero y la fuente (HU-75) da la pista del cofre.
- **Test que lo detecta:** ninguno (HU-12 solo lee el cartel de la plaza).

### B-45 · Día 1 en adelante, casa del jugador · HU-25

- **Fallo:** al dormir no aparece "Partida guardada".
- **Cómo reproducirlo:** dormir en la cama.
- **Resultado esperado:** aparece brevemente "Partida guardada" y después el fundido a negro.
- **Resultado real:** no aparece el mensaje, aunque la partida sí se guarda.
- **Severidad:** baja.
- **Por qué está:** separa lo que se ve (el mensaje) de lo que pasa (el guardado). El alumnado tiene que comprobar las dos cosas, por ejemplo con "Continuar".
- **Cómo se siembra:** en GameScene (`goToBed`), no llamar a `showMessage`.
- **No bloquea porque:** la partida se guarda igualmente.
- **Test que lo detecta:** HU-25, escenario 1 ("Guardado al dormir").

### B-46 · Día 3 en adelante, cualquier zona · HU-84

- **Fallo:** la Tarta de moras da 25 de energía en vez de 35.
- **Cómo reproducirlo:** cocinar una Tarta de moras (3 Moras y 1 Manzana) y comérsela desde el inventario con 50 de energía.
- **Resultado esperado:** la energía sube a 85.
- **Resultado real:** sube a 75.
- **Severidad:** baja.
- **Por qué está:** enseña a comprobar el número exacto que da la historia, no solo que la energía sube.
- **Cómo se siembra:** en src/data/items.json, la `energy` de la Tarta de moras vale 25.
- **No bloquea porque:** solo da algo menos de energía.
- **Test que lo detecta:** ninguno (HU-84 no come los platos).

### B-47 · Día 2 en adelante, lago · HU-87

- **Fallo:** en el minijuego de pesca no suena el carrete.
- **Cómo reproducirlo:** pescar y mantener el pez dentro de la zona verde.
- **Resultado esperado:** suena el carrete mientras el pez está en la zona.
- **Resultado real:** no suena. Los demás sonidos de la pesca sí.
- **Severidad:** baja.
- **Por qué está:** enseña a probar también el sonido que pide la historia.
- **Cómo se siembra:** en GameScene (`updateFishingGame`), no reproducir `fishReel`.
- **No bloquea porque:** el minijuego funciona igual.
- **Test que lo detecta:** HU-87, escenario 6 ("Sonidos").

### Regresiones (historias del sprint 1)

Fallos en historias que ya se probaron en el sprint 1. Sirven para explicar las pruebas de regresión: lo que ya funcionaba hay que volver a probarlo en cada versión.

### B-48 · Menú principal · HU-05 · Bug que vuelve

- **Fallo:** el mismo que B-04, ya corregido. "Salir" → "No" cierra el juego.
- **Cómo reproducirlo:** en el menú principal, elegir "Salir" y responder "No".
- **Resultado esperado:** el cuadro se cierra y el menú sigue abierto.
- **Resultado real:** aparece la pantalla de despedida.
- **Severidad:** alta.
- **Por qué está:** un bug corregido que vuelve. Lo correcto es reabrir el ticket del sprint 1 o enlazar el nuevo al anterior.
- **Cómo se siembra:** en `exit()` (src/scenes/MenuScene.ts), `if (yes !== undefined)` en vez de `if (yes)`.
- **No bloquea porque:** se recarga la página y se usa "Continuar".
- **Test que lo detecta:** HU-05, escenario 2 ("Cancelar la salida").

### B-49 · Día 1, tienda · HU-08 · Bug que vuelve

- **Fallo:** el mismo que B-02, ya corregido. Al entrar en la tienda se aparece en la esquina de arriba a la izquierda.
- **Cómo reproducirlo:** entrar en la tienda desde la plaza.
- **Resultado esperado:** el personaje aparece junto a la puerta.
- **Resultado real:** aparece en la casilla (2, 2), lejos de la puerta.
- **Severidad:** media.
- **Por qué está:** igual que B-48.
- **Cómo se siembra:** en `tienda()` (tools/generar-mapas.mjs), mover `llegada-plaza` a (2, 2) y volver a generar los mapas.
- **No bloquea porque:** se puede andar hasta el mostrador y hasta la puerta.
- **Test que lo detecta:** HU-08, escenarios 1 ("Entrar a la tienda") y 3 ("Transición en curso").

### B-50 · Día 1, plaza · HU-65 · Efecto colateral

- **Fallo:** "Recibiste 1 Manzanas de parte del alcalde".
- **Cómo reproducirlo:** completar el encargo 1 (llevarle la carta al alcalde) y leer el mensaje al terminar el diálogo. También pasa con la Carta ("Recibiste 1 Cartas del alcalde de parte de la vendedora").
- **Resultado esperado:** "Recibiste Manzana de parte del alcalde".
- **Resultado real:** "Recibiste 1 Manzanas de parte del alcalde".
- **Severidad:** baja.
- **Por qué está:** una regresión creíble. El texto se rompe por un cambio en los plurales de los objetos del sprint 2.
- **Cómo se siembra:** en `receivedMessage()` (src/systems/quests.ts), usar siempre la cantidad y el plural.
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** HU-65, escenarios 1 ("La carta") y 2 ("Recompensa de un encargo"). También HU-37, escenario 1, y HU-72, escenario 5.

### B-51 · Día 2 en adelante · HU-22 · Efecto colateral

- **Fallo:** después de dormir en la cama, el reloj avanza el doble de rápido.
- **Cómo reproducirlo:** dormir en la cama, cerrar el resumen y medir con un cronómetro cuánto avanza la hora en 1 minuto real.
- **Resultado esperado:** 60 minutos de juego.
- **Resultado real:** 120 minutos. Se corrige al cargar la partida o al dormirse a medianoche.
- **Condición:** haber dormido en la cama en esta sesión.
- **Severidad:** media (el día dura la mitad).
- **Por qué está:** dormir (sprint 2) rompe el reloj (sprint 1). Enseña que una función nueva puede romper otra que ya se dio por buena.
- **Cómo se siembra:** `setClockSpeed()` en src/systems/time.ts. `sleepUntilMorning` (GameScene) lo pone a 2 al despertar de la cama y `resetClock()` lo devuelve a 1.
- **No bloquea porque:** solo acorta el día; se arregla cargando la partida.
- **Test que lo detecta:** ninguno (HU-22 mide el reloj sin haber dormido).

### B-52 · Cualquier día · HU-26 · Efecto colateral

- **Fallo:** después de cerrar el inventario con Escape, Escape ya no abre la pausa.
- **Cómo reproducirlo:** abrir el inventario con I, cerrarlo con Escape y volver a pulsar Escape.
- **Resultado esperado:** se abre el menú de pausa.
- **Resultado real:** no pasa nada hasta que se cruza una puerta. Si el inventario se cierra con I, la pausa funciona.
- **Condición:** cerrar el inventario con Escape, no con I.
- **Severidad:** media.
- **Por qué está:** el inventario (sprint 2) rompe la pausa (sprint 1), y solo por uno de los dos caminos. Enseña a probar las distintas formas de hacer lo mismo.
- **Cómo se siembra:** en InventoryScene, al cerrar con Escape, llamar a `blockPause()` de GameScene. El bloqueo solo se quita en `create` (al cambiar de zona).
- **No bloquea porque:** basta con cruzar una puerta.
- **Test que lo detecta:** ninguno (HU-26 no abre antes el inventario).

## Versión del sprint 3 (valtrigo-sembrado-sprint-3)

Versión para el sprint 3, en la rama `valtrigo-sembrado-sprint-3`. El planteamiento y el reparto están en docs/bugs-sprint-3.md.

- **Base:** la rama `fixed-sprint-2` (los arreglos del triaje del sprint 2) más los créditos finales (HU-88). No lleva la vida del juego (HU-89 a HU-92).
- **Bugs pendientes:** B-10, B-13, B-24, B-36, B-43, B-44, B-45, B-50 y B-51. Nadie los encontró en el sprint 2 y siguen en el código tal como se sembraron. Sus fichas están más arriba.
- **Bugs heredados:** B-08, B-14, B-16, B-22 y B-23. Se siembran como en valtrigo-sembrado; sus fichas están más arriba.
- **Bugs nuevos y regresiones:** de B-53 a B-70, con sus fichas a continuación.
- **Sin test que los detecte:** B-55, B-56, B-58, B-60, B-63, B-66 y B-70, además de los cinco del sprint 2 (B-10, B-13, B-43, B-44 y B-51). Se comprobaron con un test provisional, que falla con el bug y pasa sin él. Las historias no se cambian, porque ya están en Jira.
- **Resultado de la batería:** 30 tests fallan y 351 pasan. Todos los fallos corresponden a un bug sembrado.

### Nuevos (historias del sprint 3)

### B-53 · Día 4, barrio · HU-31

- **Fallo:** al entrar en el barrio sigue sonando la música de la plaza.
- **Cómo reproducirlo:** ir de la plaza al barrio por el camino del oeste.
- **Resultado esperado:** la música cambia a la del barrio.
- **Resultado real:** sigue la de la plaza, sin reiniciarse.
- **Severidad:** baja.
- **Por qué está:** enseña a probar la música zona por zona, no solo las primeras que se visitan.
- **Cómo se siembra:** en src/data/zones.json, poner al barrio la pista assets/audio/plaza.mp3.
- **No bloquea porque:** solo afecta a la música.
- **Test que lo detecta:** HU-70, escenario 1 ("Entrar al barrio").

### B-54 · Cualquier día, opciones · HU-33

- **Fallo:** la tabla de controles dice "Inventario: O" y "Objetivos: I".
- **Cómo reproducirlo:** abrir "Opciones" y leer la tabla de controles. Después, en la partida, pulsar I y O.
- **Resultado esperado:** Inventario con I y Objetivos con O, como funciona el juego.
- **Resultado real:** la tabla tiene las dos teclas intercambiadas; el juego funciona bien.
- **Severidad:** baja.
- **Por qué está:** enseña a comparar cada fila de una tabla de ayuda con lo que hace de verdad la tecla.
- **Cómo se siembra:** en OptionsScene (`CONTROLS`), intercambiar las teclas de "Inventario" y "Objetivos".
- **No bloquea porque:** las teclas funcionan bien.
- **Test que lo detecta:** HU-33, escenario 3 ("Contenido completo").

### B-55 · Día 1 en adelante, tienda · HU-36

- **Fallo:** la tercera pestaña de la tienda se llama "Upgrades".
- **Cómo reproducirlo:** abrir la tienda y mirar las pestañas.
- **Resultado esperado:** "Mejoras" (HU-85). Todos los textos del juego están en español (HU-36).
- **Resultado real:** "Upgrades".
- **Severidad:** baja.
- **Por qué está:** enseña a revisar el idioma de todos los textos, también los de las pestañas y botones.
- **Cómo se siembra:** en ShopScene (`refresh`), mostrar "Upgrades" como nombre de la pestaña "Mejoras". La pestaña funciona igual.
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** ninguno (el test de idioma de HU-36 no lo detecta).

### B-56 · Día 7, plaza (feria) · HU-58

- **Fallo:** Elena dice "He venido por el networking, pero bueno... el futuro es ansiedad.", la frase de Fran.
- **Cómo reproducirlo:** el día 7 (o con la partida de práctica "Día 7: la feria"), hablar con Elena y con Fran en la plaza.
- **Resultado esperado:** Elena dice "He venido porque me han prometido que después pondrán margarita frozen."
- **Resultado real:** los dos dicen la frase de Fran.
- **Severidad:** baja.
- **Por qué está:** enseña a comprobar los textos exactos que da la historia.
- **Cómo se siembra:** en src/data/dialogues.json, copiar el `fairGreeting` de Fran en el de Elena.
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** ninguno (HU-58 solo comprueba el diálogo de Rosa).

### B-57 · Día 5, torre · HU-64

- **Fallo:** la primera vez que se entra en la torre aparece "La relojera viene a la torre de 9:00 a 20:00".
- **Cómo reproducirlo:** entrar en la torre por primera vez (abre el día 5). Volver a las 21:00 y ver que la relojera sigue allí.
- **Resultado esperado:** "La relojera viene a la torre de 9:00 a 22:00".
- **Resultado real:** "de 9:00 a 20:00". La relojera sí está hasta las 22:00.
- **Severidad:** baja. El jugador puede dejar de ir cuando todavía podría hablar con ella.
- **Por qué está:** enseña a contrastar un aviso con el comportamiento real (HU-64 y HU-40).
- **Cómo se siembra:** en src/data/zones.json, escribir "20:00" en lugar de `{hasta}` en el aviso de la torre.
- **No bloquea porque:** la relojera está hasta las 22:00.
- **Test que lo detecta:** HU-64, escenarios 1 ("Primera visita") y 2 ("Cerrar el aviso").

### B-58 · Día 1 en adelante, barrio · HU-70

- **Fallo:** el cartel de la casa de Fran dice "Casa de Elena". Hay dos carteles "Casa de Elena".
- **Cómo reproducirlo:** en el barrio, leer los carteles de las casas de abajo.
- **Resultado esperado:** "Casa de Fran".
- **Resultado real:** "Casa de Elena".
- **Severidad:** baja.
- **Por qué está:** enseña a revisar todos los elementos de una lista, no solo el primero.
- **Cómo se siembra:** en src/data/signs.json, cambiar el texto de `casa-fran`.
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** ninguno (HU-70 solo lee el cartel de la casa de Tomás y Pablo).

### B-59 · Día 1 en adelante, barrio · HU-71

- **Fallo:** Bigotes dice "¡Guau!".
- **Cómo reproducirlo:** hablar con Bigotes en el barrio.
- **Resultado esperado:** "¡Miau!".
- **Resultado real:** "¡Guau!".
- **Severidad:** baja.
- **Por qué está:** un fallo de texto fácil para empezar el sprint.
- **Cómo se siembra:** en src/data/dialogues.json, cambiar las líneas de Bigotes.
- **No bloquea porque:** la misión de Bigotes se completa igual.
- **Test que lo detecta:** HU-71, escenario 5 ("Hablar con Bigotes"), y HU-72, escenario 6 ("Encontrar a Bigotes").

### B-60 · Día 1 en adelante, barrio · HU-69 · Bug visual

- **Fallo:** el árbol alto que hay debajo de la entrada del barrio (casillas 28, 13 y 28, 14) tiene la copa verde y el tronco otoñal.
- **Cómo reproducirlo:** entrar en el barrio desde la plaza y mirar el árbol que queda justo debajo del personaje.
- **Resultado esperado:** las dos partes son del mismo árbol (HU-69 y glosario visual).
- **Resultado real:** un árbol mezclado.
- **Severidad:** baja.
- **Por qué está:** enseña a comparar con el glosario visual.
- **Cómo se siembra:** en tools/generar-mapas.mjs, `barrio()` marca el árbol con `map.mixedTree` y `shapeTrees` le pone el tronco del otro color. Después, `node tools/generar-mapas.mjs`. Solo cambia esa casilla y las colisiones son las mismas.
- **No bloquea porque:** es solo visual.
- **Test que lo detecta:** ninguno (HU-69 no revisa el barrio).

### B-61 · Día 1 en adelante, plaza · HU-75

- **Fallo:** "Echar una moneda" en la fuente quita 10 monedas.
- **Cómo reproducirlo:** anotar el dinero, echar una moneda y volver a mirarlo. Con 5 a 9 monedas, intentarlo también.
- **Resultado esperado:** cuesta 5 monedas.
- **Resultado real:** cuesta 10; con 5 a 9 monedas aparece "No tienes monedas suficientes".
- **Severidad:** media.
- **Por qué está:** enseña a comprobar el dinero antes y después y a probar el valor límite (5 monedas).
- **Cómo se siembra:** en src/data/fountain.json, poner `coin.cost` a 10.
- **No bloquea porque:** las pistas también están en los carteles.
- **Test que lo detecta:** HU-75, escenario 4 ("Echar una moneda").

### B-62 · Cualquier día · HU-34

- **Fallo:** al recargar la página, el volumen de la música y el silencio se conservan, pero los efectos vuelven a 5 barras.
- **Cómo reproducirlo:** en Opciones, poner música y efectos a valores distintos de los iniciales, recargar la página y volver a Opciones.
- **Resultado esperado:** se conservan los tres ajustes.
- **Resultado real:** los efectos vuelven a 5.
- **Severidad:** baja.
- **Por qué está:** enseña a probar cada ajuste por separado, no solo el primero.
- **Cómo se siembra:** en `loadSettings()` (src/systems/settings.ts), usar siempre `DEFAULT_EFFECT_BARS` para los efectos.
- **No bloquea porque:** se pueden volver a ajustar.
- **Test que lo detecta:** HU-34, escenario 1 ("Ajustes que se mantienen"), y HU-30, escenario 1 ("Silenciar").

### B-63 · Día 7, lago · HU-60

- **Fallo:** durante el concurso de pesca, cada lanzamiento gasta 6 de energía.
- **Cómo reproducirlo:** el día 7 (o con la partida de práctica "Día 7: la feria"), inscribirse en el puesto de pesca, ir al lago, anotar la energía y lanzar la caña varias veces.
- **Resultado esperado:** durante el concurso no se gasta energía.
- **Resultado real:** baja 6 por lanzamiento.
- **Severidad:** media.
- **Por qué está:** enseña a comprobar las reglas especiales de un modo de juego.
- **Cómo se siembra:** en GameScene, cobrar `work('cast')` también con el concurso en marcha (quitar `!isFishingContestRunning() &&`).
- **No bloquea porque:** se puede comer o beber de la fuente; con poca energía aparece "Estás demasiado cansado" y basta con recuperarla.
- **Test que lo detecta:** ninguno (los tests de HU-60 no miran la energía).

### B-64 · Día 2 en adelante · HU-74

- **Fallo:** las misiones con hora límite muestran en la lista de objetivos una hora más de la real. La de Rosa ("Una trucha para Rosa") dice "Antes de las 13:00", pero falla a las 12:00.
- **Cómo reproducirlo:** el día 3, aceptar la misión de Rosa en el lago, abrir la lista de objetivos (O), apartado "Misiones", y esperar a las 12:00 sin entregar la Trucha.
- **Resultado esperado:** "Antes de las 12:00".
- **Resultado real:** "Antes de las 13:00", y a las 12:00 aparece "Misión fallida: Una trucha para Rosa".
- **Severidad:** media. El jugador cree que tiene una hora más.
- **Por qué está:** enseña a comparar lo que se anuncia con lo que pasa al llegar la hora.
- **Cómo se siembra:** en ObjectivesScene, sumar una hora a `mission.deadline` al mostrarla.
- **No bloquea porque:** la misión se vuelve a ofrecer al día siguiente.
- **Test que lo detecta:** HU-74, escenario 1 ("Hora límite en la lista").

### B-65 · Menú principal, créditos finales · HU-88

- **Fallo:** en los créditos finales, Moisés Muley Álvarez aparece antes que Mateo José Moya Jiménez.
- **Cómo reproducirlo:** ver los créditos finales y comparar el orden de los nombres de QA con el de la historia.
- **Resultado esperado:** el orden de HU-88.
- **Resultado real:** esos dos nombres están intercambiados.
- **Severidad:** baja.
- **Por qué está:** enseña a comprobar una lista entera, no solo que aparezcan los nombres.
- **Cómo se siembra:** en src/data/endCredits.json, intercambiar esos dos nombres seguidos.
- **No bloquea porque:** solo afecta a los créditos.
- **Test que lo detecta:** HU-88, escenario 3 ("Los nombres").

### B-66 · Día 2 en adelante · HU-73

- **Fallo:** con 3 misiones activas, los vecinos que tienen una misión que ofrecer siguen mostrando "!", pero al hablar con ellos dicen "Ya tienes 3 misiones activas".
- **Condición:** tener 3 misiones activas.
- **Cómo reproducirlo:** aceptar 3 misiones y buscar a otro vecino con una misión de ese día (por ejemplo, Bruno el día 3).
- **Resultado esperado:** sin indicador, porque no ofrecería nada.
- **Resultado real:** aparece "!".
- **Severidad:** baja.
- **Por qué está:** enseña a probar un indicador en el límite (3 misiones), no solo en el caso normal.
- **Cómo se siembra:** en `npcMarker()` (GameScene), quitar la comprobación `canAcceptMoreMissions()`.
- **No bloquea porque:** solo es un indicador.
- **Test que lo detecta:** ninguno (HU-73 no prueba el límite de misiones).

### B-67 · Día 3 en adelante, bosque · HU-77

- **Fallo:** si se sale del bosque con algunas losas encendidas, al volver siguen encendidas.
- **Condición:** salir del bosque sin resolver el acertijo y volver.
- **Cómo reproducirlo:** pisar 3 losas, salir al lago y volver al bosque.
- **Resultado esperado:** las losas se apagan.
- **Resultado real:** siguen encendidas y se puede seguir donde se dejó.
- **Severidad:** baja. Facilita el acertijo.
- **Por qué está:** enseña a probar qué pasa al abandonar algo a medias.
- **Cómo se siembra:** en GameScene, no vaciar `litSlabs` al crear la zona y dibujar las losas encendidas que tenga (`addSlab`).
- **No bloquea porque:** solo facilita el acertijo.
- **Test que lo detecta:** HU-77, escenario 5 ("Salir del bosque").

### Regresiones (historias del sprint 2)

### B-68 · Día 2, granja · HU-42 · Bug que vuelve

- **Fallo:** el mismo que B-33, ya corregido. Al sembrar, la semilla no se gasta.
- **Cómo reproducirlo:** cavar una parcela, sembrar y mirar la cantidad de semillas en el inventario.
- **Resultado esperado:** 1 semilla menos.
- **Resultado real:** la misma cantidad.
- **Severidad:** media. Se puede sembrar todo el huerto con una sola semilla.
- **Por qué está:** un bug corregido que vuelve. Lo correcto es reabrir el ticket del sprint 2 o enlazar el nuevo al anterior.
- **Cómo se siembra:** como B-33: en GameScene, no llamar a `removeItem(seed, 1)` al sembrar (y quitar `removeItem` del import).
- **No bloquea porque:** solo da ventaja.
- **Test que lo detecta:** HU-42, escenario 1 ("Sembrar").

### B-69 · Día 2 en adelante, lago · HU-48 · Bug que vuelve

- **Fallo:** el mismo que B-37, ya corregido. Si se pulsa E antes de "¡Pica!", aparece "Has tirado demasiado tarde".
- **Cómo reproducirlo:** lanzar la caña y pulsar E enseguida.
- **Resultado esperado:** "Has tirado demasiado pronto".
- **Resultado real:** "Has tirado demasiado tarde".
- **Severidad:** baja.
- **Por qué está:** igual que B-68.
- **Cómo se siembra:** como B-37: cambiar el texto en GameScene (sección de la pesca).
- **No bloquea porque:** es solo texto.
- **Test que lo detecta:** HU-48, escenario 3 ("Demasiado pronto").

### B-70 · Día 1 en adelante, plaza (tablón) · HU-53 · Efecto colateral

- **Fallo:** con 3 misiones activas y ningún pedido, el tablón dice "Ya tienes 3 pedidos activos" y no deja aceptar el pedido del día.
- **Condición:** tener 3 misiones activas.
- **Cómo reproducirlo:** aceptar 3 misiones de los vecinos y pulsar E junto al tablón.
- **Resultado esperado:** el tablón ofrece el pedido del día. Las misiones no bloquean los pedidos (HU-53 y HU-72).
- **Resultado real:** "Ya tienes 3 pedidos activos".
- **Severidad:** media.
- **Por qué está:** las misiones (sprint 3) rompen el tablón (sprint 2). Enseña que una función nueva puede romper otra que ya se dio por buena.
- **Cómo se siembra:** en `todayOrderStatus()` (src/systems/orders.ts), devolver 'full' también con 3 misiones activas.
- **No bloquea porque:** basta con completar una misión.
- **Test que lo detecta:** ninguno (HU-53 no tiene misiones activas).

## Trampas: no son bugs

Comportamientos que pueden parecer fallos pero son lo que piden las historias. Sirven para que el alumnado aprenda a consultar el requisito antes de reportar.

- La cámara no se mueve dentro de la casa del jugador ni en los interiores pequeños, porque la zona es más pequeña que la pantalla (HU-09).
- Fuera del horario de la tienda (de 07:00 a 19:00), al caminar hacia la puerta aparece "La tienda está cerrada, vuelve a las 7" y no se entra. Si el jugador está dentro cuando cierra, la vendedora dice "La tienda está cerrada" (HU-17).
- Al dormirse a medianoche, el progreso no guardado del día se pierde (HU-24 y HU-25).
- El inventario, la tienda, la lista de objetivos y el fogón no detienen el reloj; solo la pausa lo para (HU-13 y HU-22).
- La torre está cerrada hasta el día 5 (HU-57), y la relojera solo está de 09:00 a 22:00 (HU-64).
- Los NPC desaparecen fuera de su horario (HU-40 y HU-71). El alcalde no está a partir de las 20:00.
- Pedro solo aparece el día 7, en la feria (HU-58).
- El día 7 el jugador se despierta a las 12:00, no a las 06:00 (HU-58).
- El día 7 los vecinos solo dicen su frase de la feria y no ofrecen misiones (HU-71).
- Una misión con hora límite que no se completa a tiempo desaparece de la lista como fallida (HU-74).
- El tablón solo deja aceptar un pedido al día y como mucho 3 activos (HU-52 y HU-53).
- Los pedidos de los días 5 y 6 piden platos cocinados, no ingredientes (HU-86).
- Al cocinar con el inventario lleno, el plato cabe si los ingredientes dejan una casilla libre (HU-84).
- La Regadera grande no riega las parcelas de los lados que no están sembradas o que ya están regadas (HU-85).
- Mayús activa y desactiva correr: no hay que mantenerla pulsada (HU-81). Correr gasta energía y con 10 o menos no se puede (HU-76).
- E confirma en las pantallas de la partida, pero en el menú principal, las opciones y el nombre solo confirma Enter (HU-82).

## Caso de prueba de ejemplo: B-03

- **Precondición:** tienda abierta, 100 monedas, inventario vacío.
- **Pasos:** hablar con la vendedora, comprar una Pala y abrir el inventario con I.
- **Resultado esperado:** la Pala aparece en el inventario con cantidad 1 y el dinero queda en 70 monedas.
- **Resultado real:** el dinero queda en 70 monedas, pero la Pala no aparece en el inventario.
