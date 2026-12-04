import hints from '../data/hints.json';
import { getGameState, isGameInProgress } from './gameState';

// Ayuda al empezar (HU-91). Cada consejo sale una sola vez por partida: los vistos se guardan en
// `GameState.seenHints`. Quien detecta el momento llama a `requestHint()` y el consejo espera en la cola hasta que
// HudScene puede mostrarlo (sin otro consejo a la vista y sin diálogos, menús ni cuadros abiertos).

export type HintId = keyof typeof hints.hints;

export const HINT_IDS = Object.keys(hints.hints) as HintId[];
export const HINT_TITLE = hints.title;
export const HINT_MS = hints.seconds * 1000;
// Energía con la que aparece el consejo de la energía (30 o menos).
export const LOW_ENERGY_HINT = hints.lowEnergy;

let queue: HintId[] = [];
// Partida a la que pertenece la cola: si se empieza o se carga otra, los consejos pendientes se descartan.
let owner: unknown = null;

function currentQueue(): HintId[] {
  const state = getGameState();
  if (owner !== state) {
    owner = state;
    queue = [];
  }
  return queue;
}

export function requestHint(id: HintId): void {
  if (!isGameInProgress() || getGameState().seenHints.includes(id) || currentQueue().includes(id)) return;
  queue.push(id);
}

// El siguiente consejo de la cola, que queda marcado como visto, o null si no hay ninguno.
export function takeNextHint(): { id: HintId; text: string } | null {
  const state = getGameState();
  queue = currentQueue().filter((id) => !state.seenHints.includes(id));
  const id = queue.shift();
  if (!id) return null;
  state.seenHints.push(id);
  return { id, text: hints.hints[id] };
}
