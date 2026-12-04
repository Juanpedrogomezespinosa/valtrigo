import { expect, test } from './fixtures';
import { animals, at, audioState, moveTo, playerInfo, setClock, setSoundSettings, startAtWith } from './helpers';

// HU-90. Mundo vivo
// Posiciones de los animales en src/data/wildlife.json. El cercado del granero va de la casilla 4,7 a la 8,3 en
// horizontal y de la 6,8 a la 9,3 en vertical.

const inPen = (animal: { x: number; y: number }) => animal.x >= 4.7 && animal.x <= 8.3 && animal.y >= 6.8 && animal.y <= 9.3;

test('Escenario 1: Gallinas en la granja', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10) });

  await moveTo(page, 'granja', { x: 10, y: 9 });

  const hens = (await animals(page)).filter((animal) => animal.kind === 'gallina');
  expect(hens).toHaveLength(3);
  expect(hens.filter(inPen)).toHaveLength(2);
});

test('Escenario 2: Los animales no estorban', async ({ page }) => {
  // La gallina de fuera del cercado está junto al manzano, en (12,5, 8,5).
  await startAtWith(page, 'granja', { x: 10, y: 8 }, { minutes: at(21) }); // de noche, quieta
  const hen = (await animals(page)).find((animal) => !inPen(animal))!;
  const before = await playerInfo(page);

  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(1000);
  await page.keyboard.up('ArrowRight');

  // Ha pasado por encima de la gallina sin detenerse.
  const after = await playerInfo(page);
  expect(after.x / 16).toBeGreaterThan(hen.x + 0.5);
  expect(after.x - before.x).toBeGreaterThan(40);
});

test('Escenario 3: Mariposas solo de día', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(19) });
  expect((await animals(page)).filter((animal) => animal.kind === 'mariposa')).toHaveLength(5);

  await setClock(page, at(21));

  await expect.poll(async () => (await animals(page)).filter((animal) => animal.kind === 'mariposa')).toHaveLength(0);
});

test('Escenario 4: Ambiente de día y de noche', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(19) + 59 });
  await expect.poll(async () => (await audioState(page)).ambience).toEqual(['day']);

  // A las 20:00 (un minuto de juego es un segundo real).
  await expect.poll(async () => (await audioState(page)).ambience, { timeout: 5000 }).toEqual(['night']);
});

test('Escenario 5: El agua del lago', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10) });

  await moveTo(page, 'lago', { x: 15, y: 18 });

  await expect.poll(async () => [...(await audioState(page)).ambience].sort()).toEqual(['day', 'water']);
});

test('Escenario 6: Interiores sin ambiente', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10) });
  await expect.poll(async () => (await audioState(page)).ambience).toEqual(['day']);

  await moveTo(page, 'casa', { x: 5, y: 6 });

  await expect.poll(async () => (await audioState(page)).ambience).toEqual([]);
});

test('Escenario 7: Ambiente silenciado', async ({ page }) => {
  await setSoundSettings(page, { musicBars: 6, effectBars: 5, muted: true });

  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10) });

  // El ambiente sale por el silencio general, igual que la música y los efectos.
  await expect.poll(async () => (await audioState(page)).ambience).toEqual(['day']);
  expect((await audioState(page)).muted).toBe(true);
});
