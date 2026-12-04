import { expect, test } from './fixtures';
import {
  at,
  floatingTexts,
  FRONT_OF_PLOT,
  NEXT_TO_BOARD,
  NEXT_TO_FORAGE,
  pickUp,
  playedEffects,
  press,
  recordEffects,
  selectShopRow,
  shopView,
  startAtWith,
  startNextTo,
} from './helpers';

// HU-89. Respuesta a las acciones
// Los efectos de los trabajos están en SFX (src/systems/audio.ts), con las claves sfx-cavar, sfx-recoger...

test('Escenario 1: Sonido al cavar', async ({ page }) => {
  await startAtWith(page, 'granja', FRONT_OF_PLOT, { minutes: at(10), energy: 100, inventory: [{ item: 'pala', quantity: 1 }] });
  await recordEffects(page);

  await press(page, 'e');

  expect(await playedEffects(page)).toContain('sfx-cavar');
  expect(await floatingTexts(page)).toContain('-8 energía');
});

test('Escenario 2: Sin herramienta no suena', async ({ page }) => {
  await startAtWith(page, 'granja', FRONT_OF_PLOT, { minutes: at(10), energy: 100, inventory: [] });
  await recordEffects(page);

  await press(page, 'e');

  expect(await playedEffects(page)).not.toContain('sfx-cavar');
  expect((await floatingTexts(page)).some((text) => text.includes('energía'))).toBe(false);
});

test('Escenario 3: Recoger un objeto', async ({ page }) => {
  await startAtWith(page, 'bosque', NEXT_TO_FORAGE['moras-3'], { minutes: at(10), energy: 100, inventory: [] });
  await recordEffects(page);

  await press(page, 'e');

  expect(await playedEffects(page)).toContain('sfx-recoger');
  await expect.poll(() => floatingTexts(page)).toContain('+1 Mora');
});

test('Escenario 4: Ganar monedas', async ({ page }) => {
  // El pedido del día 3, "Trucha para la cena", da 30 monedas.
  await startAtWith(page, 'plaza', NEXT_TO_BOARD, {
    day: 3,
    minutes: at(10),
    activeOrders: [3],
    acceptedOrderDays: [3],
    inventory: [{ item: 'trucha', quantity: 1 }],
  });

  await press(page, 'e');

  await expect.poll(() => floatingTexts(page)).toContain('+30 monedas');
});

test('Escenario 5: En la tienda no aparece', async ({ page }) => {
  await startNextTo(page, 'vendedora', { minutes: at(10), money: 100, inventory: [{ item: 'pala', quantity: 1 }] });
  await press(page, 'e');
  await press(page, 'ArrowRight');
  expect((await shopView(page))?.tab).toBe('Vender');

  await selectShopRow(page, 'pala');
  await press(page, 'Enter');
  await page.waitForTimeout(300);

  expect(await floatingTexts(page)).toEqual([]);
});

test('Escenario 6: El texto desaparece', async ({ page }) => {
  await startAtWith(page, 'plaza', { x: 20, y: 17 }, { minutes: at(10), inventory: [] });
  await pickUp(page, 'manzana', 2);
  await expect.poll(() => floatingTexts(page)).toContain('+2 Manzanas');

  await page.waitForTimeout(1200);

  expect(await floatingTexts(page)).toEqual([]);
});
