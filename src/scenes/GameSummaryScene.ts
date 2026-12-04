import Phaser from 'phaser';
import diary from '../data/diary.json';
import missions from '../data/missions.json';
import quests from '../data/quests.json';
import { COLORS, FONT_FAMILY } from '../config';
import { addStats, getGameState } from '../systems/gameState';
import { PUZZLES } from '../systems/puzzles';
import { addTitle } from '../ui/title';

export interface GameSummarySceneData {
  // Se llama al cerrar el resumen con E: entonces empiezan los créditos finales (HU-88).
  onClose: () => void;
}

const PANEL_WIDTH = 560;
const PANEL_HEIGHT = 470;

// Resumen de la partida (HU-92). Aparece al cerrar el mensaje de final (HU-37), con la partida detenida. Las monedas,
// las cosechas y los peces son los de los días terminados (`totalStats`) más los de hoy (`dayStats`), contados como
// en el resumen del día (HU-39). E lo cierra.
export class GameSummaryScene extends Phaser.Scene {
  private summary!: GameSummarySceneData;

  constructor() {
    super('GameSummaryScene');
  }

  init(data: GameSummarySceneData): void {
    this.summary = data;
  }

  create(): void {
    const { width, height } = this.scale;
    const state = getGameState();
    const totals = addStats(state.totalStats, state.dayStats);
    const top = (height - PANEL_HEIGHT) / 2;
    this.add
      .rectangle(width / 2, height / 2, PANEL_WIDTH, PANEL_HEIGHT, Phaser.Display.Color.HexStringToColor(COLORS.background).color)
      .setStrokeStyle(2, Phaser.Display.Color.HexStringToColor(COLORS.text).color);
    addTitle(this, 'Resumen de la partida', top + 40);

    const rows: [name: string, text: string][] = [
      ['dias', `Días en Valtrigo: ${state.day}`],
      ['monedas', `Monedas ganadas: ${totals.moneyEarned}`],
      ['cosechas', `Cosechas: ${totals.harvests}`],
      ['peces', `Peces: ${totals.fish}`],
      ['encargos', `Encargos completados: ${state.completedQuests.length} de ${quests.length}`],
      ['misiones', `Misiones completadas: ${state.completedMissions.length} de ${missions.missions.length}`],
      ['paginas', `Páginas del diario: ${state.diaryPages.length} de ${Object.keys(diary.pages).length}`],
      ['puzles', `Puzles resueltos: ${state.solvedPuzzles.length} de ${Object.keys(PUZZLES).length}`],
    ];
    rows.forEach(([name, text], index) => {
      this.add
        .text(width / 2, top + 100 + index * 38, text, { fontFamily: FONT_FAMILY, fontSize: '22px', color: COLORS.text })
        .setOrigin(0.5)
        .setName(name);
    });
    this.add
      .text(width / 2, top + PANEL_HEIGHT - 28, 'Pulsa E para continuar', { fontFamily: FONT_FAMILY, fontSize: '20px', color: COLORS.selected })
      .setOrigin(0.5);

    this.input.keyboard!.once('keydown-E', () => {
      this.scene.stop();
      this.summary.onClose();
    });
  }
}
