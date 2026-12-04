import Phaser from 'phaser';
import { COLORS, FONT_FAMILY, WORLD_ZOOM } from '../config';
import { getGameState } from '../systems/gameState';
import { ITEMS, type ItemId } from '../systems/inventory';

// Textos flotantes encima del personaje (HU-89): "-8 energía", "+1 Nabo", "+15 monedas".
// - La energía la anuncia GameScene.work(), que es por donde pasan todos los trabajos.
// - Los objetos y las monedas se detectan comparando el inventario y el dinero con los del fotograma anterior, así
//   se cubren todas las formas de recibirlos (cosechas, cofres, peces, recompensas, premios...) sin tocar cada una.
//   Con la tienda, la cocina o el inventario abiertos no se anuncia nada: lo que cambia ahí ya se ve en su pantalla.
// - Al crear la escena (cambio de zona, despertar o cargar partida) se toma la situación de partida sin anunciarla.

const RISE = 12; // píxeles de mundo que sube el texto
const DURATION_MS = 1000;
const LINE_HEIGHT = 9; // separación entre textos que se ven a la vez
const SILENT_SCENES = ['ShopScene', 'CookScene', 'InventoryScene'];
export const FEEDBACK_COLORS = { energy: '#ff9b8f', item: COLORS.text, money: COLORS.selected };

type Snapshot = { money: number; items: Map<string, number> };

export class ActionFeedback {
  private last: Snapshot;
  private texts: Phaser.GameObjects.Text[] = [];

  constructor(
    private scene: Phaser.Scene,
    private anchor: () => { x: number; top: number },
  ) {
    this.last = snapshot();
  }

  // Se llama en cada fotograma.
  update(): void {
    const now = snapshot();
    const silent = SILENT_SCENES.some((key) => this.scene.scene.isActive(key));
    if (!silent) {
      for (const [item, quantity] of now.items) {
        const gained = quantity - (this.last.items.get(item) ?? 0);
        if (gained > 0) {
          const { name, plural } = ITEMS[item as ItemId];
          this.show(`+${gained} ${gained === 1 ? name : plural}`, FEEDBACK_COLORS.item);
        }
      }
      const earned = now.money - this.last.money;
      if (earned > 0) this.show(`+${earned} monedas`, FEEDBACK_COLORS.money);
    }
    this.last = now;
  }

  energySpent(amount: number): void {
    this.show(`-${amount} energía`, FEEDBACK_COLORS.energy);
  }

  // Los textos que se ven ahora (para los tests).
  visibleTexts(): string[] {
    return this.texts.filter((text) => text.active).map((text) => text.text);
  }

  private show(message: string, color: string): void {
    this.texts = this.texts.filter((text) => text.active);
    const { x, top } = this.anchor();
    const text = this.scene.add
      .text(x, top - 2 - this.texts.length * LINE_HEIGHT, message, {
        fontFamily: FONT_FAMILY,
        fontSize: '8px',
        color,
        stroke: '#000000',
        strokeThickness: 2,
      })
      .setResolution(WORLD_ZOOM * 2)
      .setOrigin(0.5, 1)
      .setDepth(20)
      .setName('texto-flotante');
    this.texts.push(text);
    // Sube durante todo el segundo y se desvanece en la última parte.
    this.scene.tweens.add({ targets: text, y: text.y - RISE, duration: DURATION_MS, onComplete: () => text.destroy() });
    this.scene.tweens.add({ targets: text, alpha: 0, delay: DURATION_MS * 0.6, duration: DURATION_MS * 0.4 });
  }
}

function snapshot(): Snapshot {
  const state = getGameState();
  const items = new Map<string, number>();
  for (const { item, quantity } of state.inventory) {
    items.set(item, (items.get(item) ?? 0) + quantity);
  }
  return { money: state.money, items };
}
