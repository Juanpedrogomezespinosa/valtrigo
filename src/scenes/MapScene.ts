import Phaser from 'phaser';
import townMap from '../data/townMap.json';
import { COLORS, FONT_FAMILY } from '../config';
import { getGameState } from '../systems/gameState';
import { ZONES, type ZoneId } from '../systems/zones';
import { addTitle } from '../ui/title';
import type { OverlaySceneData } from './InventoryScene';

const BOX = { width: 170, height: 54 };
const SMALL_BOX = { width: 140, height: 44 };
const color = (hex: string) => Phaser.Display.Color.HexStringToColor(hex).color;

// Mapa del pueblo (HU-92). Se abre con M encima de la partida y se cierra con M o Escape. Como el inventario
// (HU-13), el tiempo sigue y el personaje no se mueve. Las 10 zonas están en src/data/townMap.json, colocadas como
// en el pueblo y unidas por los caminos y las puertas; los interiores son recuadros más pequeños. La zona en la que
// está el jugador se resalta en amarillo, con "Estás aquí" debajo.
export class MapScene extends Phaser.Scene {
  private onClose!: () => void;

  constructor() {
    super('MapScene');
  }

  init(data: OverlaySceneData): void {
    this.onClose = data.onClose;
  }

  create(): void {
    const { width, height } = this.scale;
    this.add.rectangle(0, 0, width, height, 0x000000, 0.8).setOrigin(0);
    addTitle(this, townMap.title, 60);

    const zones = townMap.zones as Record<ZoneId, { x: number; y: number; small?: boolean }>;
    const here = getGameState().zone;
    const lines = this.add.graphics().lineStyle(6, color('#c9a46a'), 1);
    for (const [from, to] of townMap.paths as [ZoneId, ZoneId][]) {
      lines.lineBetween(zones[from].x, zones[from].y, zones[to].x, zones[to].y);
    }

    for (const [zone, { x, y, small }] of Object.entries(zones) as [ZoneId, { x: number; y: number; small?: boolean }][]) {
      const size = small ? SMALL_BOX : BOX;
      const current = zone === here;
      this.add
        .rectangle(x, y, size.width, size.height, color(COLORS.background))
        .setStrokeStyle(current ? 4 : 2, color(current ? COLORS.selected : COLORS.text))
        .setName(`zona-${zone}`);
      this.add
        .text(x, y, ZONES[zone].name, {
          fontFamily: FONT_FAMILY,
          fontSize: small ? '16px' : '20px',
          color: current ? COLORS.selected : COLORS.text,
          align: 'center',
          wordWrap: { width: size.width - 12 },
        })
        .setOrigin(0.5)
        .setName(current ? 'zona-actual' : `nombre-${zone}`);
      if (current) {
        this.add
          .text(x, y + size.height / 2 + 6, townMap.here, { fontFamily: FONT_FAMILY, fontSize: '18px', color: COLORS.selected })
          .setOrigin(0.5, 0)
          .setName('estas-aqui');
      }
    }

    this.add
      .text(width - 24, height - 24, 'M o Escape: cerrar', { fontFamily: FONT_FAMILY, fontSize: '18px', color: COLORS.text })
      .setOrigin(1, 1);

    const keyboard = this.input.keyboard!;
    keyboard.on('keydown-M', () => this.close());
    keyboard.on('keydown-ESC', () => this.close());
  }

  private close(): void {
    this.scene.stop();
    this.onClose();
  }
}
