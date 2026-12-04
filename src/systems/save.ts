import { HINT_IDS } from './hints';
import { emptyDayStats, type GameState } from './gameState';
import { defaultAppearance } from './appearance';

// Sistema de guardado. Todo acceso a localStorage pasa por aquí.
// Si el navegador no permite guardar datos, el juego sigue funcionando sin partida guardada.

const SAVE_KEY = 'valtrigo.partida';
const SAVE_VERSION = 1;

interface SaveData {
  version: number;
  state: GameState;
}

function readSaveData(): SaveData | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return null;
    }
    const data = JSON.parse(raw) as SaveData;
    return data.version === SAVE_VERSION ? data : null;
  } catch {
    return null;
  }
}

// Indica si existe una partida guardada válida.
export function hasSavedGame(): boolean {
  return readSaveData() !== null;
}

// Devuelve la partida guardada, o null si no hay ninguna válida.
// Las listas que no existían en partidas guardadas más antiguas se rellenan vacías (y el resumen del día, a cero).
export function readSave(): GameState | null {
  const state = readSaveData()?.state;
  return state
    ? {
        ...state,
        // Las partidas guardadas antes de HU-67 no tienen nombre.
        playerName: state.playerName ?? 'Forastero',
        // Las partidas guardadas antes de HU-68 tienen el aspecto inicial.
        appearance: state.appearance ?? defaultAppearance(),
        completedQuests: state.completedQuests ?? [],
        questProgress: state.questProgress ?? {},
        pickedUpItems: state.pickedUpItems ?? [],
        dayStats: state.dayStats ?? emptyDayStats(),
        // Las partidas guardadas antes de HU-92 empiezan a contar los totales al cargarse, y las de antes de HU-91
        // dan todos los consejos por vistos.
        totalStats: state.totalStats ?? emptyDayStats(),
        seenHints: state.seenHints ?? HINT_IDS,
        dayEvents: state.dayEvents ?? [],
        visitedZones: state.visitedZones ?? [],
        plots: state.plots ?? {},
        applePickedDay: state.applePickedDay ?? null,
        foraged: state.foraged ?? [],
        activeOrders: state.activeOrders ?? [],
        acceptedOrderDays: state.acceptedOrderDays ?? [],
        diaryPages: state.diaryPages ?? [],
        harvestEntry: state.harvestEntry ?? null,
        fishingContestDone: state.fishingContestDone ?? false,
        fishingContest: state.fishingContest ?? null,
        fishingResult: state.fishingResult ?? null,
        ceremonyDone: state.ceremonyDone ?? false,
        activeMissions: state.activeMissions ?? [],
        completedMissions: state.completedMissions ?? [],
        missionProgress: state.missionProgress ?? [],
        fountainDay: state.fountainDay ?? null,
        solvedPuzzles: state.solvedPuzzles ?? [],
        upgrades: state.upgrades ?? [],
        harvestedOnce: state.harvestedOnce ?? false,
      }
    : null;
}

// Indica si la partida guardada coincide con el estado indicado, es decir, si no hay cambios sin guardar.
// Los consejos vistos (HU-91) no cuentan: ver un consejo no es progreso.
export function isSaved(state: GameState): boolean {
  const saved = readSave();
  const withoutHints = (game: GameState) => JSON.stringify({ ...game, seenHints: [] });
  return saved !== null && withoutHints(saved) === withoutHints(state);
}

// Guarda la partida y sobrescribe la anterior, si la había.
// Devuelve false si el navegador no permite guardar.
export function writeSave(state: GameState): boolean {
  try {
    const data: SaveData = { version: SAVE_VERSION, state };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
