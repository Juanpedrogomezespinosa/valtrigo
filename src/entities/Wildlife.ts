import Phaser from 'phaser';
import wildlife from '../data/wildlife.json';
import { TILE_SIZE } from '../config';

// Mundo vivo (HU-90): animales decorativos y hojas que caen. No son obstáculos ni se puede interactuar con ellos.
// Las posiciones están en src/data/wildlife.json, en casillas. El movimiento usa el generador de azar de Phaser y no
// el del juego (src/systems/random.ts), para no alterar las secuencias que fijan los tests con `setRandom`.
// También los usa la cinemática de los créditos finales (HU-88).

type AnimalData = { kind: string; sprite: string; x: number; y: number; area?: number[] };

const rnd = new Phaser.Math.RandomDataGenerator([`${Date.now()}`]);
const HEN_SPEED = 10; // px/s
const BUTTERFLY_RADIUS = 1.5 * TILE_SIZE;
const FROG_HOP = 8; // px que puede alejarse una rana de su sitio

export const ANIMAL_SHEETS = ['gallina-blanca', 'gallina-marron', 'rana', 'mariposa-roja', 'mariposa-azul'];

abstract class Animal {
  readonly sprite: Phaser.GameObjects.Sprite;
  constructor(
    protected scene: Phaser.Scene,
    readonly kind: string,
    data: AnimalData,
  ) {
    this.sprite = scene.add.sprite(data.x * TILE_SIZE, data.y * TILE_SIZE, data.sprite, 0).setName(`animal-${kind}`);
  }
  abstract update(delta: number, isDay: boolean): void;
}

// Gallina: camina despacio hacia un punto de su zona, se para y picotea. De noche, quieta.
class Hen extends Animal {
  private area: Phaser.Geom.Rectangle;
  private target: Phaser.Math.Vector2 | null = null;
  private wait = rnd.between(500, 2500);
  private frameMs = 0;

  constructor(scene: Phaser.Scene, data: AnimalData) {
    super(scene, 'gallina', data);
    const [left, top, right, bottom] = data.area!.map((value) => value * TILE_SIZE);
    this.area = new Phaser.Geom.Rectangle(left, top, right - left, bottom - top);
  }

  update(delta: number, isDay: boolean): void {
    if (!isDay) {
      this.target = null;
      this.sprite.setFrame(0);
      return;
    }
    if (this.target) {
      const step = (HEN_SPEED * delta) / 1000;
      const distance = Phaser.Math.Distance.Between(this.sprite.x, this.sprite.y, this.target.x, this.target.y);
      if (distance <= step) {
        this.sprite.setPosition(this.target.x, this.target.y).setFrame(0);
        this.target = null;
        this.wait = rnd.between(1000, 3500);
        return;
      }
      const angle = Phaser.Math.Angle.Between(this.sprite.x, this.sprite.y, this.target.x, this.target.y);
      this.sprite.x += Math.cos(angle) * step;
      this.sprite.y += Math.sin(angle) * step;
      this.sprite.setFlipX(this.target.x > this.sprite.x); // la hoja mira a la izquierda
      this.frameMs += delta;
      this.sprite.setFrame(Math.floor(this.frameMs / 220) % 2);
      return;
    }
    this.wait -= delta;
    // Mientras espera, a ratos picotea (el segundo fotograma, con la cabeza baja).
    this.sprite.setFrame(this.wait % 1400 < 350 ? 1 : 0);
    if (this.wait <= 0) {
      this.target = new Phaser.Math.Vector2(rnd.realInRange(this.area.left, this.area.right), rnd.realInRange(this.area.top, this.area.bottom));
    }
  }
}

// Rana: quieta y, de vez en cuando, un saltito sin alejarse de su sitio.
class Frog extends Animal {
  private home: Phaser.Math.Vector2;
  private wait = rnd.between(1500, 6000);
  private hopping = false;

  constructor(scene: Phaser.Scene, data: AnimalData) {
    super(scene, 'rana', data);
    this.home = new Phaser.Math.Vector2(this.sprite.x, this.sprite.y);
  }

  update(delta: number): void {
    if (this.hopping) return;
    this.wait -= delta;
    if (this.wait > 0) return;
    this.hopping = true;
    const x = this.home.x + rnd.realInRange(-FROG_HOP, FROG_HOP);
    const y = this.home.y + rnd.realInRange(-FROG_HOP / 2, FROG_HOP / 2);
    const from = { x: this.sprite.x, y: this.sprite.y };
    this.sprite.setFrame(1).setFlipX(x > from.x);
    // El salto avanza hasta el punto nuevo describiendo un arco de 4 px de alto.
    this.scene.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 350,
      onUpdate: (tween) => {
        const p = tween.getValue() ?? 0;
        this.sprite.setPosition(from.x + (x - from.x) * p, from.y + (y - from.y) * p - Math.sin(p * Math.PI) * 4);
      },
      onComplete: () => {
        this.sprite.setFrame(0);
        this.hopping = false;
        this.wait = rnd.between(2500, 7000);
      },
    });
  }
}

// Mariposa: revolotea alrededor de su sitio. Solo de día.
class Butterfly extends Animal {
  private center: Phaser.Math.Vector2;
  private time = rnd.realInRange(0, 10_000);
  private speed = rnd.realInRange(0.7, 1.2);

  constructor(scene: Phaser.Scene, data: AnimalData) {
    super(scene, 'mariposa', data);
    this.center = new Phaser.Math.Vector2(this.sprite.x, this.sprite.y);
    this.sprite.setDepth(15);
    const key = `${data.sprite}-volar`;
    if (!scene.anims.exists(key)) {
      // Hoja de 4×4: columnas por dirección y filas por fotograma. Se usa la primera columna.
      scene.anims.create({ key, frames: scene.anims.generateFrameNumbers(data.sprite, { frames: [0, 4, 8, 12] }), frameRate: 10, repeat: -1 });
    }
    this.sprite.play(key);
  }

  update(delta: number, isDay: boolean): void {
    this.sprite.setVisible(isDay);
    if (!isDay) return;
    this.time += (delta / 1000) * this.speed;
    this.sprite.setPosition(
      this.center.x + Math.cos(this.time * 0.9) * BUTTERFLY_RADIUS * Math.sin(this.time * 0.37),
      this.center.y + Math.sin(this.time * 1.3) * BUTTERFLY_RADIUS * 0.6,
    );
  }
}

export class Wildlife {
  readonly animals: Animal[];

  constructor(scene: Phaser.Scene, zone: string) {
    const list = (wildlife.zones as Record<string, AnimalData[]>)[zone] ?? [];
    this.animals = list.map((data) => {
      if (data.kind === 'gallina') return new Hen(scene, data);
      if (data.kind === 'rana') return new Frog(scene, data);
      return new Butterfly(scene, data);
    });
  }

  update(delta: number, isDay: boolean): void {
    for (const animal of this.animals) animal.update(delta, isDay);
  }

  // Animales que se ven, por tipo y posición en casillas (para los tests).
  visible(): { kind: string; x: number; y: number }[] {
    return this.animals
      .filter((animal) => animal.sprite.visible)
      .map((animal) => ({ kind: animal.kind, x: animal.sprite.x / TILE_SIZE, y: animal.sprite.y / TILE_SIZE }));
  }
}

// Hojas otoñales que caen dentro de lo que ve la cámara (HU-90, y en los créditos finales, HU-88).
export class FallingLeaves {
  private elapsed = 0;
  private leaves: Phaser.GameObjects.Sprite[] = [];

  constructor(
    private scene: Phaser.Scene,
    private camera: Phaser.Cameras.Scene2D.Camera,
    private everyMs = wildlife.leaves.everyMs,
  ) {
    if (!scene.anims.exists('hoja-girar')) {
      scene.anims.create({ key: 'hoja-girar', frames: scene.anims.generateFrameNumbers('hoja', { start: 0, end: 5 }), frameRate: 6, repeat: -1 });
    }
  }

  update(delta: number): void {
    this.elapsed += delta;
    while (this.elapsed >= this.everyMs) {
      this.elapsed -= this.everyMs;
      this.spawn();
    }
  }

  // Quita las hojas que están cayendo (en los créditos, al cambiar de zona).
  clear(): void {
    for (const leaf of this.leaves) leaf.destroy();
    this.leaves = [];
  }

  private spawn(): void {
    const view = this.camera.worldView;
    const x = rnd.realInRange(view.left - 20, view.right);
    const y = view.top - 8;
    const leaf = this.scene.add
      .sprite(x, y, 'hoja', 0)
      .setTint(rnd.pick(wildlife.leaves.colors))
      .setDepth(16)
      .setName('hoja')
      .play({ key: 'hoja-girar', startFrame: rnd.between(0, 5) });
    this.leaves = this.leaves.filter((other) => other.active);
    this.leaves.push(leaf);
    const duration = rnd.between(5000, 8000);
    const fall = view.height + 24;
    this.scene.tweens.add({ targets: leaf, y: y + fall, duration, ease: 'Linear', onComplete: () => leaf.destroy() });
    // Vaivén lateral mientras cae, con algo de deriva hacia la derecha, como si soplara una brisa.
    this.scene.tweens.add({ targets: leaf, x: x + rnd.realInRange(10, 40), duration, ease: 'Linear' });
    this.scene.tweens.add({ targets: leaf, angle: rnd.realInRange(-30, 30), duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }
}
