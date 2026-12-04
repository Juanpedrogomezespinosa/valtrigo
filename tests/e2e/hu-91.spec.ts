import { expect, test } from './fixtures';
import {
  allHintsBut,
  at,
  choosePauseOption,
  NEXT_TO_FORAGE,
  openGame,
  openPause,
  openPracticeMenu,
  pickUp,
  press,
  readSavedGame,
  startAtWith,
  startNewGame,
  visibleHint,
  waitForScene,
} from './helpers';

// HU-91. Ayuda al empezar
// Consejos en src/data/hints.json. Las partidas guardadas de los tests no los tienen, así que se dan por vistos
// todos; cada escenario deja sin ver los que necesita.

const MOVE = 'Muévete con las flechas o WASD. Escape abre la pausa.';
const INVENTORY = 'Pulsa I para abrir el inventario.';
const ENERGY = 'Te queda poca energía: come algo o duerme en tu cama.';

test('Escenario 1: Primer consejo', async ({ page }) => {
  await startNewGame(page);

  await expect.poll(() => visibleHint(page)).toBe(MOVE);
});

test('Escenario 2: El consejo desaparece', async ({ page }) => {
  await startNewGame(page);
  await expect.poll(() => visibleHint(page)).toBe(MOVE);

  await page.waitForTimeout(6500);

  expect(await visibleHint(page)).toBeNull();
});

test('Escenario 3: Consejo al recibir un objeto', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10), inventory: [], seenHints: allHintsBut('inventario') });

  await pickUp(page, 'manzana', 1);

  await expect.poll(() => visibleHint(page)).toBe(INVENTORY);
});

test('Escenario 4: Solo una vez', async ({ page }) => {
  test.setTimeout(30_000);
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10), inventory: [], seenHints: allHintsBut('inventario') });
  await pickUp(page, 'manzana', 1);
  await expect.poll(() => visibleHint(page)).toBe(INVENTORY);
  await expect.poll(() => visibleHint(page), { timeout: 8000 }).toBeNull();

  await pickUp(page, 'semilla', 1);
  await page.waitForTimeout(500);

  expect(await visibleHint(page)).toBeNull();
});

test('Escenario 5: Se guardan con la partida', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10), inventory: [], seenHints: allHintsBut('inventario') });
  await pickUp(page, 'manzana', 1);
  await expect.poll(() => visibleHint(page)).toBe(INVENTORY);
  await openPause(page);
  await choosePauseOption(page, 'Guardar partida');
  expect((await readSavedGame(page))?.seenHints).toContain('inventario');

  // Vuelve a abrir el juego y continúa la partida guardada.
  await openGame(page);
  await press(page, 'ArrowDown');
  await press(page, 'Enter');
  await waitForScene(page, 'GameScene');
  await pickUp(page, 'semilla', 1);
  await page.waitForTimeout(500);

  expect(await visibleHint(page)).toBeNull();
});

test('Escenario 6: Poca energía', async ({ page }) => {
  await startAtWith(page, 'bosque', NEXT_TO_FORAGE['setas-1'], {
    minutes: at(10),
    energy: 32,
    inventory: [],
    seenHints: allHintsBut('energia'),
  });
  expect(await visibleHint(page)).toBeNull();

  await press(page, 'e'); // recoger setas gasta 2 de energía

  await expect.poll(() => visibleHint(page)).toBe(ENERGY);
});

test('Escenario 7: Partidas de práctica', async ({ page }) => {
  await openPracticeMenu(page);

  await press(page, 'Enter'); // la primera partida de la lista
  await waitForScene(page, 'GameScene');
  await page.waitForTimeout(1000);

  expect(await visibleHint(page)).toBeNull();
});
