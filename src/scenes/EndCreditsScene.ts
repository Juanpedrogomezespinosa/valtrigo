import Phaser from 'phaser';
import credits from '../data/endCredits.json';
import { COLORS, FONT_FAMILY, NIGHT_COLOR, NIGHT_MAX_ALPHA, TILE_SIZE, WORLD_ZOOM } from '../config';
import { FallingLeaves, Wildlife } from '../entities/Wildlife';
import { musicElapsed, playZoneMusic, stopAmbience } from '../systems/audio';
import { mapKey, type ZoneId } from '../systems/zones';

// Créditos finales (HU-88): una cinemática por el pueblo mientras arranca la canción y, después, los nombres uno a
// uno sobre el pueblo oscurecido, mientras la cámara sigue recorriendo zonas.
// - Las tomas (src/data/endCredits.json) indican la zona, el intervalo de la canción y el recorrido de la cámara, en
//   casillas. Entre dos tomas de zonas distintas hay un fundido a negro.
// - La luz (noche y atardecer) sale de unos fotogramas clave del mismo archivo.
// - Todo depende del segundo de la canción, así que la imagen sigue a la música aunque el equipo vaya lento.
// Se abren desde el menú principal (HU-35) y al cerrar el resumen de la partida (HU-92). Escape los salta.
//
// Para que la cámara no tiemble:
// - El reloj de audio avanza a saltos que no coinciden con los fotogramas. La escena lleva su propio reloj, que
//   avanza con el tiempo real de cada fotograma y se corrige poco a poco hacia el de la música.
// - La cámara no redondea a píxeles del mundo (con zoom ×3, eso son saltos de 3 píxeles de pantalla): se coloca en
//   múltiplos de un píxel de pantalla, así que se mueve de píxel en píxel.
// - El recorrido es una curva suave (Catmull-Rom) que solo frena al principio y al final de cada toma.

export type EndCreditsSceneData = {
  // Se ejecuta al terminar la canción o al saltar los créditos.
  onFinish: (scene: Phaser.Scene) => void;
};

type Card = { role: string; name: string };
type Character = { id: string; x: number; y: number; walkTo?: number; from?: number; to?: number };
type ShotData = { zone: string; from: number; to: number; path: number[][]; rays?: boolean; characters?: Character[] };
type Shot = ShotData & {
  sprites: Phaser.GameObjects.Sprite[];
  walkers: { sprite: Phaser.GameObjects.Sprite; data: Character }[];
  wildlife: Wildlife;
};
type LightKey = { at: number; night: number; dusk: number };

const SHEET_COLUMNS = 4; // hojas de personajes de Ninja Adventure: abajo, arriba, izquierda y derecha
const FADE_IN = 3; // segundos: fundido desde negro al empezar
const FADE_OUT = 3; // segundos: fundido a negro al terminar
const TITLE = { in: 26.5, out: 32 }; // el título aparece al llegar a la torre y se va antes de los nombres
const DIM_ALPHA = 0.7; // oscurecimiento del pueblo detrás de los nombres
const CARD_FADE = 1.2; // segundos de fundido de cada nombre
const DUSK_COLOR = 0xff7a2f;
const CLOCK_CORRECTION = 0.05; // parte del desfase con la música que se corrige en cada fotograma
const CLOCK_JUMP = 0.25; // con más desfase (al empezar o tras un parón), el reloj salta directamente
const CLOUD_SPEED = 5; // px de mundo por segundo

const { cinematic } = credits;

export class EndCreditsScene extends Phaser.Scene {
  private onFinish!: EndCreditsSceneData['onFinish'];
  private cards: Card[] = [];
  private finished = false;
  private musicReady = false;
  private readyAt = 0; // hora de la escena en que se pudo empezar (si no hay reloj de audio)
  private clock = 0; // segundo de la canción, suavizado
  private shots: Shot[] = [];
  private layers = new Map<string, Phaser.Tilemaps.TilemapLayer[]>();
  private mapSize = new Map<string, { width: number; height: number }>();
  private clouds: Phaser.GameObjects.Image[] = [];
  private current: Shot | null = null;
  private leaves!: FallingLeaves;
  private night!: Phaser.GameObjects.Rectangle;
  private dusk!: Phaser.GameObjects.Rectangle;
  private rays!: Phaser.GameObjects.Image;
  private dim!: Phaser.GameObjects.Rectangle;
  private black!: Phaser.GameObjects.Rectangle;
  private title!: Phaser.GameObjects.Text;
  private role!: Phaser.GameObjects.Text;
  private name!: Phaser.GameObjects.Text;

  constructor() {
    super('EndCreditsScene');
  }

  init(data: EndCreditsSceneData): void {
    this.onFinish = data.onFinish;
    this.finished = false;
    this.musicReady = false;
    this.clock = 0;
    this.shots = [];
    this.layers.clear();
    this.mapSize.clear();
    this.clouds = [];
    this.current = null;
    this.cards = credits.sections.flatMap((section) => section.names.map((name) => ({ role: section.role, name })));
  }

  create(): void {
    const { width, height } = this.scale;
    stopAmbience(); // HU-90: durante los créditos solo suena su canción
    const world: Phaser.GameObjects.GameObject[] = [];

    // Un mapa por zona, todos en el mismo sitio: cada toma muestra el suyo.
    for (const zone of new Set(cinematic.shots.map((shot) => shot.zone))) {
      const map = this.make.tilemap({ key: mapKey(zone as ZoneId) });
      const tiles = [
        map.addTilesetImage('kenney-tiny-town', 'tiles-town')!,
        map.addTilesetImage('kenney-tiny-dungeon', 'tiles-dungeon')!,
        map.addTilesetImage('agua', 'tiles-agua')!,
      ];
      const layers = [map.createLayer('suelo', tiles)!, map.createLayer('obstaculos', tiles)!];
      layers.forEach((layer) => layer.setVisible(false));
      world.push(...layers);
      this.layers.set(zone, layers);
      this.mapSize.set(zone, { width: map.widthInPixels, height: map.heightInPixels });
    }
    for (const data of cinematic.shots as ShotData[]) {
      const wildlife = new Wildlife(this, data.zone);
      const sprites = (data.characters ?? []).map((character) =>
        this.add.sprite(tileCenter(character.x), tileCenter(character.y), character.id, 0),
      );
      const walkers = (data.characters ?? [])
        .map((character, index) => ({ sprite: sprites[index], data: character }))
        .filter(({ data: character }) => character.walkTo !== undefined);
      walkers.forEach(({ data: character }) => this.createWalkRight(character.id));
      const shot: Shot = { ...data, sprites, walkers, wildlife };
      this.setShotVisible(shot, false);
      world.push(...sprites, ...wildlife.animals.map((animal) => animal.sprite));
      this.shots.push(shot);
    }
    // Sombras de nubes que pasan despacio por el suelo.
    for (let i = 0; i < 3; i++) {
      const cloud = this.add.image(0, 0, 'nube').setTint(0x000000).setAlpha(0.08).setScale(2.5).setDepth(14);
      this.clouds.push(cloud);
      world.push(cloud);
    }

    const camera = this.cameras.main;
    camera.setZoom(WORLD_ZOOM).setRoundPixels(false).setBackgroundColor('#000000');
    this.leaves = new FallingLeaves(this, camera, 700);

    // Encima, sin ampliar: la luz, el oscurecimiento de los nombres, los textos y el negro de los fundidos.
    this.night = this.add.rectangle(0, 0, width, height, NIGHT_COLOR).setOrigin(0);
    this.dusk = this.add.rectangle(0, 0, width, height, DUSK_COLOR).setOrigin(0).setAlpha(0).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.rays = this.add.image(-40, -30, 'rayos').setOrigin(0).setScale(5).setAlpha(0).setBlendMode(Phaser.BlendModes.ADD);
    this.dim = this.add.rectangle(0, 0, width, height, 0x000000).setOrigin(0).setAlpha(0);
    const shadow = { offsetX: 2, offsetY: 2, color: '#000000', blur: 4, fill: true };
    this.title = this.add
      .text(width / 2, height / 2, credits.title, { fontFamily: FONT_FAMILY, fontSize: '72px', color: COLORS.text, shadow })
      .setOrigin(0.5)
      .setName('titulo');
    this.role = this.add
      .text(width / 2, height / 2 - 34, '', { fontFamily: FONT_FAMILY, fontSize: '26px', color: COLORS.selected, shadow })
      .setOrigin(0.5)
      .setName('papel');
    this.name = this.add
      .text(width / 2, height / 2 + 14, '', { fontFamily: FONT_FAMILY, fontSize: '40px', color: COLORS.text, shadow })
      .setOrigin(0.5)
      .setName('nombre');
    const hint = this.add
      .text(width - 20, height - 16, 'Escape: saltar', { fontFamily: FONT_FAMILY, fontSize: '16px', color: COLORS.text })
      .setOrigin(1, 1)
      .setAlpha(0.8);
    this.black = this.add.rectangle(0, 0, width, height, 0x000000).setOrigin(0);
    const overlay = [this.night, this.dusk, this.rays, this.dim, this.title, this.role, this.name, hint, this.black];

    // La cámara de la interfaz ignora el mundo; la del mundo ignora la interfaz y también las hojas, que se crean
    // después (se añaden a la lista en cada fotograma, ver `update`).
    const ui = this.cameras.add(0, 0, width, height);
    camera.ignore(overlay);
    ui.ignore(world);
    this.events.on(Phaser.Scenes.Events.ADDED_TO_SCENE, (object: Phaser.GameObjects.GameObject) => {
      if (object.name === 'hoja') ui.ignore(object);
    });

    // La canción empieza desde el principio. Si aún no se ha descargado, la pantalla espera en negro.
    const { key, path } = credits.music;
    const markReady = () => {
      this.musicReady = true;
      this.readyAt = this.time.now;
    };
    if (this.cache.audio.exists(key)) {
      markReady();
    } else {
      this.load.once(Phaser.Loader.Events.COMPLETE, markReady);
    }
    playZoneMusic(this, key, path);

    this.input.keyboard!.on('keydown-ESC', () => this.finish());
    this.update(0, 0);
  }

  update(_time: number, delta: number): void {
    if (this.finished) return;
    const t = this.tick(delta);
    const duration = this.duration();
    if (t >= duration) {
      this.finish();
      return;
    }

    this.showShot(t);
    this.moveCamera(t);
    this.moveWalkers(t);
    this.current?.wildlife.update(delta, true);
    if (this.musicReady) this.leaves.update(delta);
    this.moveClouds(t);

    const light = lightAt(t);
    this.night.setAlpha(Math.min(light.night, NIGHT_MAX_ALPHA));
    this.dusk.setAlpha(light.dusk);
    this.rays.setAlpha(this.current?.rays ? 0.08 + Math.sin(t * 1.3) * 0.03 : 0);

    const intro = credits.introSeconds;
    this.dim.setAlpha(DIM_ALPHA * clamp01((t - (intro - 1)) / 2));
    const start = 1 - t / FADE_IN;
    const end = clamp01((t - (duration - FADE_OUT)) / FADE_OUT);
    this.black.setAlpha(this.musicReady ? Math.max(start, end, this.cutFade(t)) : 1);
    this.title.setAlpha(fadeWindow(t, TITLE.in, TITLE.out, 1.5));

    const card = this.cardAt(t);
    this.role.setVisible(card !== null);
    this.name.setVisible(card !== null);
    if (card) {
      this.role.setText(card.card.role).setAlpha(card.alpha);
      this.name.setText(card.card.name).setAlpha(card.alpha);
    }
  }

  // --- Para los tests ---

  // Los nombres en el orden en que aparecen, con su papel.
  getCards(): Card[] {
    return this.cards;
  }

  // El nombre que se ve ahora, o null durante la cinemática y entre dos nombres.
  getVisibleCard(): Card | null {
    return this.cardAt(this.clock)?.card ?? null;
  }

  getElapsed(): number {
    return this.clock;
  }

  // La zona que se ve ahora.
  getZone(): string | null {
    return this.current?.zone ?? null;
  }

  // --- Línea de tiempo ---

  // Avanza el reloj suavizado: con el tiempo real del fotograma y corrigiendo poco a poco el desfase con la música.
  private tick(delta: number): number {
    const target = this.elapsed();
    this.clock += delta / 1000;
    const error = target - this.clock;
    this.clock = Math.abs(error) > CLOCK_JUMP ? target : this.clock + error * CLOCK_CORRECTION;
    return Math.max(0, this.clock);
  }

  // Segundo de la canción. Si hay reloj de audio, se usa ese; si no (el navegador no tiene Web Audio), el de la escena.
  private elapsed(): number {
    const fromMusic = musicElapsed(this, credits.music.key);
    if (fromMusic !== null) return fromMusic;
    return this.musicReady ? (this.time.now - this.readyAt) / 1000 : 0;
  }

  private duration(): number {
    const buffer = this.cache.audio.get(credits.music.key) as AudioBuffer | undefined;
    return buffer?.duration ?? credits.music.seconds;
  }

  // Cada nombre tiene el mismo tiempo, desde que acaba la cinemática hasta el fundido final. El último se queda
  // hasta el final de la canción.
  private cardAt(t: number): { card: Card; alpha: number } | null {
    const start = credits.introSeconds;
    if (t < start) return null;
    const end = this.duration() - FADE_OUT;
    const slot = (end - start) / this.cards.length;
    const index = Math.min(Math.floor((t - start) / slot), this.cards.length - 1);
    const from = start + index * slot;
    const to = index === this.cards.length - 1 ? Infinity : from + slot;
    const alpha = fadeWindow(t, from, to, CARD_FADE);
    return alpha > 0 ? { card: this.cards[index], alpha } : null;
  }

  // La toma de este momento (la última sigue hasta el final de la canción).
  private shotAt(t: number): Shot {
    return this.shots.find((shot) => t < shot.to) ?? this.shots[this.shots.length - 1];
  }

  private showShot(t: number): void {
    const shot = this.shotAt(t);
    if (shot === this.current) return;
    const zoneChanged = shot.zone !== this.current?.zone;
    if (this.current) this.setShotVisible(this.current, false);
    this.setShotVisible(shot, true);
    if (zoneChanged) {
      const size = this.mapSize.get(shot.zone)!;
      this.cameras.main.setBounds(0, 0, size.width, size.height);
      this.leaves.clear();
      this.placeClouds(size.width, size.height);
    }
    this.current = shot;
  }

  private setShotVisible(shot: Shot, visible: boolean): void {
    // Las capas del mapa se comparten entre tomas de la misma zona.
    for (const [zone, layers] of this.layers) {
      if (zone === shot.zone) layers.forEach((layer) => layer.setVisible(visible));
    }
    shot.sprites.forEach((sprite) => sprite.setVisible(visible));
    shot.wildlife.animals.forEach((animal) => animal.sprite.setVisible(visible));
  }

  // Negro de los fundidos entre zonas: sube hasta el cambio de toma y baja después.
  private cutFade(t: number): number {
    const fade = cinematic.fadeBetweenZones;
    let alpha = 0;
    for (let i = 1; i < this.shots.length; i++) {
      if (this.shots[i].zone === this.shots[i - 1].zone) continue;
      const cut = this.shots[i].from;
      alpha = Math.max(alpha, 1 - Math.abs(t - cut) / fade);
    }
    return clamp01(alpha);
  }

  private moveCamera(t: number): void {
    const shot = this.current;
    if (!shot) return;
    const progress = smoothstep(clamp01((t - shot.from) / (shot.to - shot.from)));
    const points = shot.path.map(([x, y]) => new Phaser.Math.Vector2(tileCenter(x), tileCenter(y)));
    const point = points.length === 1 ? points[0] : catmullRom(points, progress);
    const camera = this.cameras.main;
    camera.centerOn(point.x, point.y);
    // De píxel de pantalla en píxel de pantalla, sin pasarse de los bordes del mapa.
    const snap = (value: number) => Math.round(value * WORLD_ZOOM) / WORLD_ZOOM;
    camera.setScroll(snap(camera.clampX(camera.scrollX)), snap(camera.clampY(camera.scrollY)));
  }

  private moveWalkers(t: number): void {
    for (const { sprite, data } of this.current?.walkers ?? []) {
      const progress = clamp01((t - data.from!) / (data.to! - data.from!));
      sprite.setX(tileCenter(data.x + (data.walkTo! - data.x) * progress));
      const walking = progress > 0 && progress < 1;
      if (walking && !sprite.anims.isPlaying) sprite.play(`${sprite.texture.key}-creditos-derecha`);
      if (!walking && sprite.anims.isPlaying) sprite.anims.stop();
      if (progress >= 1) sprite.setVisible(false);
    }
  }

  private placeClouds(mapWidth: number, mapHeight: number): void {
    this.clouds.forEach((cloud, index) => {
      cloud.setData('baseX', (index * mapWidth) / this.clouds.length);
      cloud.setData('mapWidth', mapWidth);
      cloud.setY(((index * 2 + 1) * mapHeight) / (this.clouds.length * 2));
    });
  }

  private moveClouds(t: number): void {
    for (const cloud of this.clouds) {
      const span = (cloud.getData('mapWidth') as number) + cloud.displayWidth * 2;
      cloud.setX(((cloud.getData('baseX') as number) + t * CLOUD_SPEED) % span - cloud.displayWidth);
    }
  }

  private createWalkRight(texture: string): void {
    const key = `${texture}-creditos-derecha`;
    if (this.anims.exists(key)) return;
    const right = 3;
    const frames = [0, 1, 2, 3].map((row) => row * SHEET_COLUMNS + right);
    this.anims.create({ key, frames: this.anims.generateFrameNumbers(texture, { frames }), frameRate: 8, repeat: -1 });
  }

  private finish(): void {
    if (this.finished) return;
    this.finished = true;
    this.onFinish(this);
  }
}

function tileCenter(tile: number): number {
  return tile * TILE_SIZE + TILE_SIZE / 2;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(value: number): number {
  return value * value * (3 - 2 * value);
}

// Punto de una curva Catmull-Rom que pasa por todos los puntos, con `progress` de 0 a 1 a lo largo de los tramos.
function catmullRom(points: Phaser.Math.Vector2[], progress: number): Phaser.Math.Vector2 {
  const xs = points.map((point) => point.x);
  const ys = points.map((point) => point.y);
  return new Phaser.Math.Vector2(
    Phaser.Math.Interpolation.CatmullRom(xs, progress),
    Phaser.Math.Interpolation.CatmullRom(ys, progress),
  );
}

// La luz en un momento: interpolación lineal entre los fotogramas clave de endCredits.json.
function lightAt(t: number): { night: number; dusk: number } {
  const keys = cinematic.light as LightKey[];
  const next = keys.findIndex((key) => key.at > t);
  if (next === -1) return keys[keys.length - 1];
  if (next === 0) return keys[0];
  const a = keys[next - 1];
  const b = keys[next];
  const p = (t - a.at) / (b.at - a.at);
  return { night: a.night + (b.night - a.night) * p, dusk: a.dusk + (b.dusk - a.dusk) * p };
}

// Opacidad de algo que se ve entre `from` y `to`, con un fundido de `fade` segundos al entrar y al salir.
function fadeWindow(t: number, from: number, to: number, fade: number): number {
  return clamp01(Math.min((t - from) / fade, (to - t) / fade));
}
