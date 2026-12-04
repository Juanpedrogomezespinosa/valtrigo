import Phaser from 'phaser';
import { VOLUME_BARS } from '../config';
import { LoopingTrack } from './music';
import { getSettings, updateSettings, type Settings } from './settings';

// Efectos de sonido. La clave es la que se usa al cargarlos y la ruta es relativa a public/.
export const SFX = {
  menuNavigate: { key: 'sfx-menu-navegar', path: 'assets/audio/sfx/menu-navegar.wav' },
  menuConfirm: { key: 'sfx-menu-confirmar', path: 'assets/audio/sfx/menu-confirmar.wav' },
  // HU-32: efectos de las acciones principales (Ninja Adventure, ver CREDITOS.md).
  steps: { key: 'sfx-pasos', path: 'assets/audio/sfx/pasos.wav' },
  openMenu: { key: 'sfx-abrir-menu', path: 'assets/audio/sfx/abrir-menu.wav' },
  buy: { key: 'sfx-compra', path: 'assets/audio/sfx/compra.wav' },
  sell: { key: 'sfx-venta', path: 'assets/audio/sfx/venta.wav' },
  chest: { key: 'sfx-cofre', path: 'assets/audio/sfx/cofre.wav' },
  questComplete: { key: 'sfx-encargo-completado', path: 'assets/audio/sfx/encargo-completado.wav' },
  // HU-32: cuadros de diálogo, al escribirse las letras y al pasar al siguiente cuadro con E (generados con
  // tools/generar-efectos.mjs).
  dialogLetter: { key: 'sfx-dialogo-letra', path: 'assets/audio/sfx/dialogo-letra.wav' },
  dialogNext: { key: 'sfx-dialogo-siguiente', path: 'assets/audio/sfx/dialogo-siguiente.wav' },
  // HU-87: pesca (Ninja Adventure, ver CREDITOS.md).
  fishCast: { key: 'sfx-pesca-lanzar', path: 'assets/audio/sfx/pesca-lanzar.wav' },
  fishBite: { key: 'sfx-pesca-pica', path: 'assets/audio/sfx/pesca-pica.wav' },
  fishReel: { key: 'sfx-pesca-carrete', path: 'assets/audio/sfx/pesca-carrete.wav' },
  fishCatch: { key: 'sfx-pesca-captura', path: 'assets/audio/sfx/pesca-captura.wav' },
  fishEscape: { key: 'sfx-pesca-escapa', path: 'assets/audio/sfx/pesca-escapa.wav' },
  // HU-78: las campanas de la torre (generadas con tools/generar-efectos.mjs).
  bellLarge: { key: 'sfx-campana-grande', path: 'assets/audio/sfx/campana-grande.wav' },
  bellMedium: { key: 'sfx-campana-mediana', path: 'assets/audio/sfx/campana-mediana.wav' },
  bellSmall: { key: 'sfx-campana-pequena', path: 'assets/audio/sfx/campana-pequena.wav' },
  // HU-89: trabajos (Ninja Adventure, ver CREDITOS.md).
  dig: { key: 'sfx-cavar', path: 'assets/audio/sfx/cavar.wav' },
  sow: { key: 'sfx-sembrar', path: 'assets/audio/sfx/sembrar.wav' },
  water: { key: 'sfx-regar', path: 'assets/audio/sfx/regar.wav' },
  harvest: { key: 'sfx-cosechar', path: 'assets/audio/sfx/cosechar.wav' },
  chop: { key: 'sfx-talar', path: 'assets/audio/sfx/talar.wav' },
  forage: { key: 'sfx-recoger', path: 'assets/audio/sfx/recoger.wav' },
} as const;

export type SfxName = keyof typeof SFX;

// HU-90: sonido ambiente de las zonas exteriores, en bucle (ver CREDITOS.md). Se cargan en BootScene.
export const AMBIENCE = {
  day: { key: 'ambiente-dia', path: 'assets/audio/ambiente/dia.mp3' },
  night: { key: 'ambiente-noche', path: 'assets/audio/ambiente/grillos.wav' },
  water: { key: 'ambiente-agua', path: 'assets/audio/ambiente/agua.mp3' },
} as const;
export type AmbienceName = keyof typeof AMBIENCE;
// El ambiente suena por debajo de los efectos: su volumen es el de los efectos por este factor.
const AMBIENCE_LEVEL = 0.6;
// Segundos del fundido al cambiar de ambiente (de día a noche, al entrar o salir de un interior).
const AMBIENCE_FADE = 1.5;

let currentMusic: { key: string; track: LoopingTrack } | null = null;
// Cuántas veces ha empezado a sonar una pista. Sirve para comprobar que la música no se reinicia.
let musicStarts = 0;
let musicVolume: GainNode | null = null;
let ambienceVolume: GainNode | null = null;
const ambience = new Map<AmbienceName, LoopingTrack>();

// Reproduce una música en bucle. Si ya está sonando, no la reinicia,
// para que no se corte al pasar entre pantallas que comparten música.
// Al cambiar de música, la anterior se desvanece mientras entra la nueva.
export function playMusic(scene: Phaser.Scene, key: string): void {
  if (currentMusic?.key === key) {
    return;
  }

  // La música usa el contexto de Web Audio de Phaser, que se activa con el primer gesto del jugador.
  // Si el navegador no tiene Web Audio, el juego sigue sin música.
  const sound = scene.sound;
  if (!(sound instanceof Phaser.Sound.WebAudioSoundManager)) {
    return;
  }

  if (!musicVolume) {
    musicVolume = sound.context.createGain();
    musicVolume.gain.value = getSettings().musicBars / VOLUME_BARS;
    musicVolume.connect(sound.destination);
  }

  const buffer = scene.cache.audio.get(key) as AudioBuffer;
  const track = new LoopingTrack(sound.context, buffer, musicVolume);

  currentMusic?.track.stop();
  track.play();
  currentMusic = { key, track };
  musicStarts++;

  // Se anota en el registro del juego para que los tests sepan qué música suena.
  scene.registry.set('music', key);
}

// Segundos que lleva sonando una música, contados por el reloj del audio, o null si no es la que suena.
// Los créditos finales (HU-88) se sincronizan así con su canción.
export function musicElapsed(scene: Phaser.Scene, key: string): number | null {
  const sound = scene.sound;
  if (currentMusic?.key !== key || !(sound instanceof Phaser.Sound.WebAudioSoundManager)) {
    return null;
  }
  return Math.max(0, sound.context.currentTime - currentMusic.track.startedAt);
}

// Detiene la música al momento (al cerrar el juego).
export function stopMusic(): void {
  currentMusic?.track.stop(0);
  currentMusic = null;
  stopAmbience(0);
}

// HU-90: deja sonando exactamente los ambientes indicados. Los que ya suenan siguen sin reiniciarse; los demás
// entran o salen con un fundido. Se llama en cada fotograma desde la partida, así que no hace nada si no cambia.
export function setAmbience(scene: Phaser.Scene, wanted: AmbienceName[]): void {
  const sound = scene.sound;
  if (!(sound instanceof Phaser.Sound.WebAudioSoundManager)) return;
  for (const [name, track] of ambience) {
    if (!wanted.includes(name)) {
      track.stop(AMBIENCE_FADE);
      ambience.delete(name);
    }
  }
  for (const name of wanted) {
    if (ambience.has(name) || !scene.cache.audio.exists(AMBIENCE[name].key)) continue;
    if (!ambienceVolume) {
      ambienceVolume = sound.context.createGain();
      ambienceVolume.gain.value = ambienceGain();
      ambienceVolume.connect(sound.destination);
    }
    const track = new LoopingTrack(sound.context, scene.cache.audio.get(AMBIENCE[name].key) as AudioBuffer, ambienceVolume);
    track.play();
    ambience.set(name, track);
  }
}

// Detiene el ambiente (al salir al menú principal y durante los créditos finales).
export function stopAmbience(fade = AMBIENCE_FADE): void {
  for (const track of ambience.values()) track.stop(fade);
  ambience.clear();
}

function ambienceGain(): number {
  return (getSettings().effectBars / VOLUME_BARS) * AMBIENCE_LEVEL;
}

// Reproduce un efecto de sonido con el volumen de efectos (HU-29).
export function playEffect(scene: Phaser.Scene, name: SfxName): void {
  scene.sound.play(SFX[name].key, { volume: getSettings().effectBars / VOLUME_BARS });
}

// Aplica las opciones de sonido al instante (HU-28 a HU-30) y las guarda (HU-34).
// El silencio usa el silencio general de Phaser, por el que pasan la música y los efectos:
// así los volúmenes conservan sus valores mientras está activo.
export function changeSoundSettings(game: Phaser.Game, changes: Partial<Settings>): Settings {
  const settings = updateSettings(changes);
  applySoundSettings(game);
  return settings;
}

export function applySoundSettings(game: Phaser.Game): void {
  const settings = getSettings();
  game.sound.mute = settings.muted;
  if (musicVolume) {
    musicVolume.gain.value = settings.musicBars / VOLUME_BARS;
  }
  if (ambienceVolume) {
    ambienceVolume.gain.value = ambienceGain();
  }
}

// Estado real del audio, para los tests.
export function getAudioState(game: Phaser.Game): {
  musicGain: number | null;
  muted: boolean;
  music: string | null;
  musicStarts: number;
  // Ambientes que suenan (HU-90) y su volumen.
  ambience: string[];
  ambienceGain: number | null;
  // Si la salida de sonido del juego está en marcha: Phaser la suspende cuando la página pierde el foco.
  running: boolean;
} {
  const context = (game.sound as Phaser.Sound.WebAudioSoundManager).context;
  return {
    musicGain: musicVolume?.gain.value ?? null,
    muted: game.sound.mute,
    music: currentMusic?.key ?? null,
    musicStarts,
    ambience: [...ambience.keys()],
    ambienceGain: ambienceVolume?.gain.value ?? null,
    running: context?.state === 'running',
  };
}

// HU-31: reproduce la música de una zona. Las pistas pesan varios MB, así que cada una se descarga
// la primera vez que se entra en su zona; mientras tanto sigue sonando la anterior.
export function playZoneMusic(scene: Phaser.Scene, key: string, path: string): void {
  if (scene.cache.audio.exists(key)) {
    playMusic(scene, key);
    return;
  }
  scene.load.audio(key, path);
  scene.load.once(Phaser.Loader.Events.COMPLETE, () => {
    // Si mientras tanto se ha salido de la partida, no se pone la música.
    if (scene.sys.isActive()) {
      playMusic(scene, key);
    }
  });
  scene.load.start();
}
