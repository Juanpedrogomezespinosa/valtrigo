import { expect, test } from './fixtures';
import {
  activeScenes,
  at,
  currentGameState,
  dialogState,
  playerInfo,
  press,
  sceneTexts,
  startAtWith,
  startNextTo,
  talkUntilChoiceOrEnd,
  waitForScene,
} from './helpers';

// HU-92. Resumen final y mapa

const BEFORE_LAST = ['encargo-1', 'encargo-2', 'encargo-3', 'encargo-4', 'encargo-5'];

async function openSummary(page: import('@playwright/test').Page, overrides = {}): Promise<void> {
  await startNextTo(page, 'alcalde', { completedQuests: BEFORE_LAST, activeQuests: ['encargo-6'], ...overrides });
  await talkUntilChoiceOrEnd(page);
  await expect.poll(async () => (await dialogState(page))?.speaker).toBe('fin');
  await press(page, 'e');
  await waitForScene(page, 'GameSummaryScene');
}

test('Escenario 1: Resumen al terminar', async ({ page }) => {
  await openSummary(page);

  const texts = await sceneTexts(page, 'GameSummaryScene');
  expect(texts).toContain('Resumen de la partida');
  for (const label of ['Días en Valtrigo', 'Monedas ganadas', 'Cosechas', 'Peces', 'Encargos completados', 'Misiones completadas', 'Páginas del diario', 'Puzles resueltos']) {
    expect(texts.some((text) => text.startsWith(label))).toBe(true);
  }
  expect(texts).toContain('Pulsa E para continuar');
});

test('Escenario 2: Datos del resumen', async ({ page }) => {
  await openSummary(page, { completedMissions: ['mision-1', 'mision-2'], diaryPages: ['pagina-1', 'pagina-2', 'pagina-3'] });

  const texts = await sceneTexts(page, 'GameSummaryScene');
  expect(texts).toContain('Encargos completados: 6 de 6');
  expect(texts).toContain('Misiones completadas: 2 de 14');
  expect(texts).toContain('Páginas del diario: 3 de 5');
});

test('Escenario 3: Del resumen a los créditos', async ({ page }) => {
  await openSummary(page);

  await press(page, 'e');

  await waitForScene(page, 'EndCreditsScene');
  expect(await activeScenes(page)).not.toContain('GameSummaryScene');
});

test('Escenario 4: Abrir el mapa', async ({ page }) => {
  await startAtWith(page, 'granja', { x: 10, y: 9 }, { minutes: at(10) });

  await press(page, 'm');

  await waitForScene(page, 'MapScene');
  const current = await page.evaluate(() => {
    const game = (window as unknown as { game: import('phaser').Game }).game;
    const map = game.scene.getScene('MapScene');
    return (map.children.getByName('zona-actual') as import('phaser').GameObjects.Text).text;
  });
  expect(current).toBe('Granja');
  expect(await sceneTexts(page, 'MapScene')).toContain('Estás aquí');
});

test('Escenario 5: Cerrar el mapa', async ({ page }) => {
  await startAtWith(page, 'granja', { x: 10, y: 9 }, { minutes: at(10) });

  for (const key of ['m', 'Escape']) {
    await press(page, 'm');
    await waitForScene(page, 'MapScene');
    await press(page, key);
    await expect.poll(async () => (await activeScenes(page)).includes('MapScene')).toBe(false);
  }

  const before = await playerInfo(page);
  await page.keyboard.down('ArrowDown');
  await page.waitForTimeout(300);
  await page.keyboard.up('ArrowDown');
  expect((await playerInfo(page)).y).toBeGreaterThan(before.y);
});

test('Escenario 6: El tiempo sigue', async ({ page }) => {
  await startAtWith(page, 'granja', { x: 10, y: 9 }, { minutes: at(10) });
  await press(page, 'm');
  await waitForScene(page, 'MapScene');
  const before = (await currentGameState(page))!.minutes;

  await page.waitForTimeout(3000);

  expect((await currentGameState(page))!.minutes).toBeGreaterThanOrEqual(before + 2);
});
