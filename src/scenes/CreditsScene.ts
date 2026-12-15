import Phaser from 'phaser';
import credits from '../data/credits.json';
import { COLORS, FONT_FAMILY } from '../config';
import { playMusic } from '../systems/audio';
import { addBackButton } from '../ui/backButton';
import { addTitle } from '../ui/title';
import type { MenuSceneData } from './MenuScene';

const LEFT = 90;

// Pantalla de créditos (HU-35): el autor, Phaser y los recursos externos con su licencia
// (datos en src/data/credits.json). "Volver" o Escape vuelven al menú principal con "Créditos" seleccionada.
export class CreditsScene extends Phaser.Scene {
  constructor() {
    super('CreditsScene');
  }

  create(): void {
    // Se llega desde los créditos finales (HU-88), que tienen su propia canción: vuelve la del menú.
    playMusic(this, 'music-menu');
    addTitle(this, 'Créditos', 60);

    const heading = { fontFamily: FONT_FAMILY, fontSize: '22px', color: COLORS.selected };
    const body = { fontFamily: FONT_FAMILY, fontSize: '20px', color: COLORS.text };

    let y = 105;
    this.add.text(LEFT, y, 'Autor', heading);
    this.add.text(LEFT + 260, y, credits.author, body).setName('autor');

    y += 36;
    this.add.text(LEFT, y, 'Motor', heading);
    const { engine } = credits;
    this.add.text(LEFT + 260, y, `${engine.name}, de ${engine.by} (${engine.license})`, body).setName('motor');

    y += 44;
    this.add.text(LEFT, y, 'Recursos', heading);
    // Los nombres largos se parten en varias líneas para no salirse por la derecha (HU-36).
    const width = this.scale.width - LEFT * 2;
    y += 32;
    credits.resources.forEach((resource, index) => {
      const name = this.add.text(LEFT, y, resource.name, { ...body, wordWrap: { width } });
      const by = this.add
        .text(LEFT + 20, y + name.height + 2, `${resource.by} · ${resource.license}`, {
          ...body,
          fontSize: '18px',
          wordWrap: { width: width - 20 },
        })
        .setName(`recurso-${index}`);
      y = by.y + by.height + 6;
    });

    addBackButton(this, this.scale.width / 2, this.scale.height - 40, () => {
      const data: MenuSceneData = { selected: 'Créditos' };
      this.scene.start('MenuScene', data);
    });
  }
}
