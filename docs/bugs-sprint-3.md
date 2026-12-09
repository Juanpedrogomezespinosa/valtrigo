# Bugs del sprint 3

Versión para valtrigo-sembrado-sprint-3.vercel.app (rama `valtrigo-sembrado-sprint-3`).

**Estado: sembrado el 2026-12-09.** Las fichas completas (pasos, por qué no bloquea y qué test lo detecta) están en docs/bugs.md, en la sección "Versión del sprint 3".

## Planteamiento

- **Base:** la rama parte de `fixed-sprint-2`, con un cherry-pick de los créditos finales (HU-88, commit 5e404b8):
  - Lleva todos los arreglos del triaje del sprint 2, incluidos los bugs reales (VAL-447 y el Siluro).
  - Lleva los bugs que nadie encontró en el sprint 2.
  - No lleva la vida del juego (HU-89 a HU-92), porque no está en las historias de Jira.
- **Alumnos:** 18. Para que cada uno pueda reportar al menos uno, esta versión tiene 32 bugs, y 15 de ellos son fáciles.
- **Cuatro tipos de bug** (decisión del autor):
  - **Pendientes (9):** siguen en el juego porque nadie los encontró en el sprint 2. Tres son de historias del sprint 1. No se añade ninguna regresión nueva del sprint 1.
  - **Heredados del sprint 3 (5):** B-08, B-14, B-16, B-22 y B-23, del catálogo original. Sus historias se prueban ahora.
  - **Nuevos (15):** de B-53 a B-67, todos en historias del sprint 3.
  - **Regresiones del sprint 2 (3):** de B-68 a B-70. Dos son bugs corregidos que vuelven y una es un efecto colateral del sprint 3 sobre el sprint 2.
- **Reglas:** se mantienen las del catálogo (docs/bugs.md):
  - Ningún bug impide seguir jugando.
  - Ningún bug depende del azar.
  - El autor hace los commits.

## Resumen

32 bugs: 9 pendientes, 5 heredados, 15 nuevos y 3 regresiones. Por dificultad: 15 fáciles, 10 medios y 7 difíciles.

| ID | Tipo | Fallo | Historia (sprint) | Dificultad |
|---|---|---|---|---|
| B-36 | Pendiente | "Has pescado un Trucha" | HU-49 (2) | Fácil |
| B-44 | Pendiente | El cartel de la granja muestra el texto del cartel del lago | HU-12 (2) | Fácil |
| B-45 | Pendiente | Al dormir no aparece "Partida guardada" | HU-25 (2) | Fácil |
| B-50 | Pendiente | "Recibiste 1 Manzanas de parte del alcalde" | HU-65 (1) | Fácil |
| B-43 | Pendiente | El pedido del día 2 paga 10 monedas, no 15 | HU-54 (2) | Medio |
| B-51 | Pendiente | Después de dormir, el reloj avanza el doble de rápido | HU-22 (1) | Medio |
| B-10 | Pendiente | Guardar en el lago guarda la posición de la entrada | HU-04 (1) | Difícil |
| B-13 | Pendiente | El cofre 2 se puede volver a abrir | HU-12 (2) | Difícil |
| B-24 | Pendiente | Correr gasta la mitad de energía | HU-76 (2) | Difícil |
| B-08 | Heredado | Falta una licencia en los créditos | HU-35 (3) | Medio |
| B-22 | Heredado | La Regadera grande gasta tres riegos | HU-85 (3) | Medio |
| B-23 | Heredado | Se puede beber de la fuente varias veces al día | HU-75 (3) | Medio |
| B-14 | Heredado | Silenciar, guardar y reanudar devuelve la música | HU-30 (3) | Difícil |
| B-16 | Heredado | Tab deja el juego sin sonido ni teclado | HU-30 (3) | Difícil |
| B-53 | Nuevo | En el barrio suena la música de la plaza | HU-31 (3) | Fácil |
| B-54 | Nuevo | En la tabla de controles, Inventario y Objetivos tienen las teclas cambiadas | HU-33 (3) | Fácil |
| B-55 | Nuevo | La pestaña "Mejoras" de la tienda se llama "Upgrades" | HU-36 (3) | Fácil |
| B-56 | Nuevo | En la feria, Elena dice la frase de Fran | HU-58 (3) | Fácil |
| B-57 | Nuevo | El aviso de la torre dice "de 9:00 a 20:00" | HU-64 (3) | Fácil |
| B-58 | Nuevo | El cartel de la casa de Fran dice "Casa de Elena" | HU-70 (3) | Fácil |
| B-59 | Nuevo | Bigotes dice "¡Guau!" | HU-71 (3) | Fácil |
| B-60 | Nuevo | Un árbol del barrio es mitad verde y mitad otoñal | HU-69 (3) | Fácil |
| B-61 | Nuevo | "Echar una moneda" en la fuente cuesta 10 monedas | HU-75 (3) | Fácil |
| B-62 | Nuevo | El volumen de los efectos no se conserva al recargar | HU-34 (3) | Medio |
| B-63 | Nuevo | En el concurso de pesca, lanzar la caña gasta energía | HU-60 (3) | Medio |
| B-64 | Nuevo | La lista de objetivos dice una hora límite que no es la real | HU-74 (3) | Medio |
| B-65 | Nuevo | En los créditos finales, dos nombres están fuera de orden | HU-88 (3) | Medio |
| B-66 | Nuevo | Con 3 misiones activas, sigue apareciendo "!" sobre los vecinos | HU-73 (3) | Difícil |
| B-67 | Nuevo | Las losas del bosque siguen encendidas al volver | HU-77 (3) | Difícil |
| B-68 | Regresión | Vuelve B-33: sembrar no gasta la semilla | HU-42 (2) | Fácil |
| B-69 | Regresión | Vuelve B-37: "Has tirado demasiado tarde" al tirar antes de tiempo | HU-48 (2) | Fácil |
| B-70 | Regresión | Con 3 misiones activas, el tablón dice "Ya tienes 3 pedidos activos" | HU-53 (2) | Medio |

Los pendientes y los heredados se siembran igual que en sus versiones anteriores. Sus fichas completas están en docs/bugs.md.

## Bugs nuevos

### B-53 · Día 4, barrio · HU-31
- **Fallo:** al entrar en el barrio sigue sonando la música de la plaza.
- **Esperado:** el barrio tiene su propia música (HU-31 y HU-70).
- **Severidad:** baja.
- **Cómo se siembra:** en src/data/zones.json, poner al barrio la pista de la plaza.
- **Para qué sirve:** probar la música zona por zona, no solo las primeras.

### B-54 · Cualquier día, opciones · HU-33
- **Fallo:** la tabla de controles dice "Inventario: O" y "Objetivos: I".
- **Esperado:** Inventario con I y Objetivos con O, que es como funciona el juego.
- **Severidad:** baja. La documentación en pantalla no coincide con el juego.
- **Cómo se siembra:** en OptionsScene, intercambiar las teclas de las dos filas.
- **Para qué sirve:** comparar cada fila de la tabla con lo que hace de verdad la tecla.

### B-55 · Día 1 en adelante, tienda · HU-36
- **Fallo:** la tercera pestaña de la tienda se llama "Upgrades".
- **Esperado:** "Mejoras". Todos los textos del juego están en español (HU-36 y HU-85).
- **Severidad:** baja.
- **Cómo se siembra:** en ShopScene (`refresh`), mostrar "Upgrades" como nombre de la pestaña "Mejoras". El nombre no se lee de src/data/upgrades.json.

### B-56 · Día 7, plaza (feria) · HU-58
- **Fallo:** Elena dice "He venido por el networking, pero bueno... el futuro es ansiedad.", la frase de Fran.
- **Esperado:** "He venido porque me han prometido que después pondrán margarita frozen."
- **Severidad:** baja.
- **Cómo se siembra:** en src/data/dialogues.json, copiar la frase de la feria de Fran en la de Elena.
- **Para qué sirve:** comprobar los textos exactos de la historia. Se llega con la partida de práctica "Día 7: la feria".

### B-57 · Día 5, torre · HU-64
- **Fallo:** la primera vez que se entra en la torre aparece "La relojera viene a la torre de 9:00 a 20:00".
- **Esperado:** "de 9:00 a 22:00". La relojera sí está hasta las 22:00.
- **Severidad:** baja. El aviso hace que el jugador no vaya cuando podría.
- **Cómo se siembra:** en src/data/zones.json, escribir "20:00" en lugar de `{hasta}`.
- **Para qué sirve:** contrastar un aviso con el comportamiento real (HU-71 y HU-64).

### B-58 · Día 1 en adelante, barrio · HU-70
- **Fallo:** el cartel de la casa de Fran dice "Casa de Elena". Hay dos carteles "Casa de Elena".
- **Esperado:** "Casa de Fran".
- **Severidad:** baja.
- **Cómo se siembra:** en src/data/signs.json, cambiar el texto de `casa-fran`.

### B-59 · Día 1 en adelante, barrio · HU-71
- **Fallo:** Bigotes dice "¡Guau!".
- **Esperado:** "¡Miau!" (HU-71).
- **Severidad:** baja.
- **Cómo se siembra:** en src/data/dialogues.json, cambiar el saludo de Bigotes.

### B-60 · Día 1 en adelante, barrio · HU-69 · Bug visual
- **Fallo:** un árbol alto del barrio tiene la copa verde y el tronco otoñal.
- **Esperado:** las dos partes son del mismo árbol (HU-69).
- **Severidad:** baja.
- **Cómo se siembra:** en `shapeTrees` (tools/generar-mapas.mjs), dibujar con la copa del otro color un árbol concreto del barrio y volver a generar los mapas. Las colisiones no cambian.
- **Para qué sirve:** comparar con el glosario visual.

### B-61 · Día 1 en adelante, plaza · HU-75
- **Fallo:** "Echar una moneda" quita 10 monedas.
- **Esperado:** 5 monedas.
- **Severidad:** media.
- **Cómo se siembra:** en src/data/fountain.json, poner el coste a 10. Con 5 a 9 monedas aparece "No tienes monedas suficientes".
- **Para qué sirve:** comprobar el dinero antes y después, y el valor límite (5 monedas).

### B-62 · Cualquier día · HU-34
- **Fallo:** al recargar la página, el volumen de la música y el silencio se conservan, pero los efectos vuelven a 5 barras.
- **Esperado:** se cargan los últimos ajustes guardados (HU-34).
- **Severidad:** baja.
- **Cómo se siembra:** en `loadSettings()` (src/systems/settings.ts), no leer `effectBars` de lo guardado.
- **Para qué sirve:** probar cada ajuste por separado, no solo el primero.

### B-63 · Día 7, lago · HU-60
- **Fallo:** durante el concurso de pesca, cada lanzamiento gasta 6 de energía.
- **Esperado:** durante el concurso, pescar no gasta energía (HU-60).
- **Severidad:** media.
- **Cómo se siembra:** en GameScene, cobrar `work('cast')` también con el concurso en marcha.
- **Para qué sirve:** comprobar las reglas especiales de un modo de juego. Se llega con la partida de práctica "Día 7: la feria".

### B-64 · Día 3, lago · HU-74
- **Fallo:** la misión de Rosa ("Una trucha para Rosa") muestra "Antes de las 13:00", pero falla a las 12:00.
- **Esperado:** "Antes de las 12:00".
- **Severidad:** media. El jugador cree que tiene una hora más.
- **Cómo se siembra:** en ObjectivesScene, mostrar la hora límite con una hora más. Pasa con todas las misiones con hora límite.
- **Para qué sirve:** comparar lo que se anuncia con lo que pasa al llegar la hora.

### B-65 · Menú principal, créditos finales · HU-88
- **Fallo:** en los créditos, dos nombres de QA están intercambiados y no siguen el orden de la historia.
- **Esperado:** el orden de HU-88.
- **Severidad:** baja.
- **Cómo se siembra:** en src/data/endCredits.json, intercambiar dos nombres seguidos de la lista de QA.
- **Para qué sirve:** comprobar una lista entera, no solo que aparezcan los nombres. Cada alumno buscará el suyo.

### B-66 · Día 2 en adelante · HU-73
- **Fallo:** con 3 misiones activas, los vecinos con una misión que ofrecer siguen mostrando "!", pero al hablar con ellos dicen "Ya tienes 3 misiones activas".
- **Esperado:** sin "!", porque no ofrecerían nada (HU-73).
- **Condición:** tener 3 misiones activas.
- **Severidad:** baja.
- **Cómo se siembra:** en `npcMarker()` (GameScene), no comprobar si caben más misiones.
- **Para qué sirve:** probar un indicador en el límite (3 misiones), no solo en el caso normal.

### B-67 · Día 3 en adelante, bosque · HU-77
- **Fallo:** si se sale del bosque con algunas losas encendidas, al volver siguen encendidas.
- **Esperado:** se apagan (HU-77).
- **Condición:** salir del bosque sin resolver el acertijo y volver.
- **Severidad:** baja. Ayuda a resolver el acertijo.
- **Cómo se siembra:** en GameScene, no vaciar `litSlabs` al crear la zona.
- **Para qué sirve:** probar qué pasa al abandonar algo a medias.

## Regresiones del sprint 2

### B-68 · Día 2, granja · HU-42 · Bug que vuelve
- **Fallo:** el mismo que B-33, ya corregido. Al sembrar, la semilla no se gasta.
- **Severidad:** media.
- **Cómo se siembra:** volver a introducir B-33 (no llamar a `removeItem` al sembrar).
- **Para qué sirve:** quien lo reportó en el sprint 2 debería reabrir su ticket o enlazar el nuevo al anterior.

### B-69 · Día 2 en adelante, lago · HU-48 · Bug que vuelve
- **Fallo:** el mismo que B-37, ya corregido. Si se pulsa E antes de "¡Pica!", aparece "Has tirado demasiado tarde".
- **Severidad:** baja.
- **Cómo se siembra:** volver a introducir B-37.

### B-70 · Día 1 en adelante, plaza (tablón) · HU-53 · Efecto colateral
- **Fallo:** con 3 misiones activas (y ningún pedido), el tablón dice "Ya tienes 3 pedidos activos" y no deja aceptar el pedido del día.
- **Esperado:** las misiones no bloquean los pedidos (HU-53 y HU-72).
- **Condición:** tener 3 misiones activas.
- **Severidad:** media. Basta con completar una misión para volver a usar el tablón.
- **Cómo se siembra:** en `orders.ts`, contar también las misiones activas al comprobar el límite de pedidos.
- **Para qué sirve:** las misiones (sprint 3) rompen el tablón (sprint 2). Una función nueva puede romper otra que ya se dio por buena.

## Resultado de la siembra

- **Batería:** 30 tests fallan y 351 pasan. Todos los fallos corresponden a un bug sembrado:
  - B-36 hace fallar también HU-39 (escenario 1) y HU-60 (escenarios 3 y 7), porque usan una Trucha.
  - B-62 hace fallar también HU-30 (escenario 1), que recarga los ajustes.
  - B-24 hace fallar HU-76, escenarios 2 y 4.
  - B-50 hace fallar también HU-37 (escenario 1) y HU-72 (escenario 5).
- **Detectados por un test:** 20 de 32.
- **Sin test que los detecte:** B-55, B-56, B-58, B-60, B-63, B-66 y B-70. Se comprobaron con un test provisional que falla con el bug y pasa sin él; después se borró. Los del sprint 2 sin test (B-10, B-13, B-43, B-44 y B-51) se comprobaron entonces.
- **B-55:** el nombre de la pestaña no está en src/data/upgrades.json, como decía la propuesta, sino en ShopScene. Se sembró allí.
