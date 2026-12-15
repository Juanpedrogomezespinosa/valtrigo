import Phaser from 'phaser';
import dialogues from '../data/dialogues.json';
import { AMBIENCE, applySoundSettings, SFX } from '../systems/audio';
import { loadSettings } from '../systems/settings';
import { ITEMS } from '../systems/inventory';
import { ANIMAL_SHEETS } from '../entities/Wildlife';
import { mapKey, ZONES, type ZoneId } from '../systems/zones';

// Escena de arranque: carga los recursos y abre el menú principal.
export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload(): void {
    // Solo se carga la música del menú. La de cada zona se cargará con su zona (HU-31),
    // para no descargar todas las pistas al arrancar.
    this.load.audio('music-menu', 'assets/audio/menu.mp3');

    for (const { key, path } of [...Object.values(SFX), ...Object.values(AMBIENCE)]) {
      this.load.audio(key, path);
    }

    this.load.image('tiles-town', 'assets/tilesets/kenney-tiny-town.png');
    this.load.image('tiles-dungeon', 'assets/sprites/kenney-tiny-dungeon.png');
    this.load.image('tiles-agua', 'assets/tilesets/agua.png');
    // Las hojas base del jugador y de la jugadora (HU-68) y todos los NPC de src/data/dialogues.json (también
    // los visitantes de la feria, HU-58).
    const npcs = Object.keys(dialogues.npcs);
    for (const character of ['jugador', 'jugadora', ...npcs]) {
      this.load.spritesheet(character, `assets/sprites/personajes/${character}.png`, { frameWidth: 16, frameHeight: 16 });
    }
    this.load.spritesheet('cofre', 'assets/sprites/cofre.png', { frameWidth: 16, frameHeight: 16 });
    this.load.image('cama', 'assets/sprites/cama.png');
    // Huerto y manzano (HU-41 a HU-45).
    this.load.spritesheet('cultivos', 'assets/sprites/cultivos.png', { frameWidth: 16, frameHeight: 16 });
    this.load.image('manzano', 'assets/sprites/manzano.png');
    // Puzles (HU-77 a HU-79).
    this.load.spritesheet('losas', 'assets/sprites/losas.png', { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet('campanas', 'assets/sprites/campanas.png', { frameWidth: 16, frameHeight: 16 });
    this.load.image('caja', 'assets/sprites/caja.png');
    this.load.image('marca', 'assets/sprites/marca.png');
    // Puntos del bosque (HU-50), páginas del diario (HU-55), mecanismo del reloj (HU-56), feria (HU-58), fogón (HU-84) y partitura (HU-78).
    for (const sprite of ['setas', 'arbusto-moras', 'tocon', 'pagina', 'mecanismo', 'guirnalda', 'poste-guirnalda', 'puesto-cosecha', 'puesto-pesca', 'escenario', 'podio', 'fogon', 'partitura']) {
      this.load.image(sprite, `assets/sprites/${sprite}.png`);
    }
    // Mundo vivo (HU-90) y cinemática de los créditos (HU-88): animales, hojas, rayos de sol y nubes.
    for (const animal of ANIMAL_SHEETS) {
      this.load.spritesheet(animal, `assets/sprites/animales/${animal}.png`, { frameWidth: 16, frameHeight: 16 });
    }
    this.load.spritesheet('hoja', 'assets/sprites/efectos/hoja.png', { frameWidth: 12, frameHeight: 7 });
    this.load.image('rayos', 'assets/sprites/efectos/rayos.png');
    this.load.image('nube', 'assets/sprites/efectos/nube.png');
    // Iconos de la interfaz (HU-80).
    for (const icon of ['sol', 'luna', 'moneda', 'energia']) {
      this.load.image(`icono-${icon}`, `assets/sprites/iconos/${icon}.png`);
    }
    for (const item of Object.keys(ITEMS)) {
      this.load.image(`objeto-${item}`, `assets/sprites/objetos/${item}.png`);
    }
    for (const npc of npcs) {
      this.load.image(`retrato-${npc}`, `assets/sprites/retratos/${npc}.png`);
    }
    for (const [zone, { map }] of Object.entries(ZONES)) {
      this.load.tilemapTiledJSON(mapKey(zone as ZoneId), map);
    }
  }

  create(): void {
    // HU-34: al abrir el juego se cargan los últimos ajustes de sonido guardados.
    loadSettings();
    applySoundSettings(this.game);
    this.scene.start('MenuScene', {});
  }
}
