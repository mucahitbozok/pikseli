import Phaser from "phaser";
import {
  createBasePhaserConfig,
  GAME_HEIGHT,
  GAME_WIDTH,
} from "@/games/core/phaserConfig";
import { soundFx } from "@/games/core/sound";
import type {
  GameBridgeCallbacks,
  GradeLevel,
  PikseliGameInstance,
  PlayerMode,
} from "@/types/game";

// 0 = yol, 1 = duvar, 2 = başlangıç, 3 = çıkış, 4 = yıldız
const LEVELS_1_4: number[][][] = [
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 1, 0, 4, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 4, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 4, 1],
    [1, 0, 0, 0, 4, 0, 0, 0, 0, 3, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 1, 4, 0, 0, 0, 1, 3, 1],
    [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 4, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1],
    [1, 4, 1, 0, 0, 0, 0, 4, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 0, 1, 0, 4, 0, 0, 1],
    [1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1],
    [1, 4, 0, 0, 0, 0, 0, 1, 3, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1],
    [1, 0, 0, 4, 0, 0, 0, 0, 4, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
];

const LEVELS_5_8: number[][][] = [
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 1, 0, 0, 4, 1, 0, 0, 0, 4, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 4, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 0, 0, 0, 4, 0, 0, 0, 1, 0, 0, 0, 0, 4, 1],
    [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 4, 0, 0, 0, 0, 0, 4, 1, 3, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 1, 4, 0, 0, 0, 1, 0, 0, 4, 0, 3, 1],
    [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 0, 1, 4, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 1, 1, 1, 0, 0, 0, 4, 1, 0, 0, 0, 4, 0, 1],
    [1, 4, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 0, 0, 1, 4, 0, 0, 0, 1, 0, 4, 0, 1],
    [1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1],
    [1, 4, 0, 0, 0, 0, 0, 1, 4, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 4, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 4, 1, 3, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
];

class MazeScene extends Phaser.Scene {
  private gradeLevel: GradeLevel;
  private callbacks: GameBridgeCallbacks;
  private levels: number[][][] = [];
  private levelIndex = 0;
  private grid: number[][] = [];
  private playerRow = 1;
  private playerCol = 1;
  private score = 0;
  private moves = 0;
  private locked = false;

  private cellSize = 56;
  private originX = 60;
  private originY = 100;

  private mapContainer!: Phaser.GameObjects.Container;
  private playerSprite!: Phaser.GameObjects.Container;
  private starMap = new Map<string, Phaser.GameObjects.Text>();
  private headerText!: Phaser.GameObjects.Text;

  constructor(gradeLevel: GradeLevel, callbacks: GameBridgeCallbacks) {
    super("MazeScene");
    this.gradeLevel = gradeLevel;
    this.callbacks = callbacks;
  }

  create() {
    this.levels = this.gradeLevel === "5-8" ? LEVELS_5_8 : LEVELS_1_4;
    this.levelIndex = 0;
    this.score = 0;
    this.moves = 0;
    this.locked = false;

    // Üst başlık
    const headerBg = this.add.graphics();
    headerBg.fillStyle(0x00a6a6, 1);
    headerBg.fillRoundedRect(40, 18, 860, 56, 20);

    this.headerText = this.add
      .text(470, 46, "", {
        fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#FFFFFF",
      })
      .setOrigin(0.5);

    this.mapContainer = this.add.container(0, 0);
    this.buildDPad();
    this.setupKeyboard();
    this.loadLevel(0);

    this.callbacks.onReady?.();
    this.callbacks.onScoreChange?.(0);
  }

  private setupKeyboard() {
    this.input.keyboard?.on("keydown-UP", () => this.tryMove(-1, 0));
    this.input.keyboard?.on("keydown-W", () => this.tryMove(-1, 0));
    this.input.keyboard?.on("keydown-DOWN", () => this.tryMove(1, 0));
    this.input.keyboard?.on("keydown-S", () => this.tryMove(1, 0));
    this.input.keyboard?.on("keydown-LEFT", () => this.tryMove(0, -1));
    this.input.keyboard?.on("keydown-A", () => this.tryMove(0, -1));
    this.input.keyboard?.on("keydown-RIGHT", () => this.tryMove(0, 1));
    this.input.keyboard?.on("keydown-D", () => this.tryMove(0, 1));
  }

  private buildDPad() {
    const padX = 1090;
    const padY = 410;
    const btnSize = 82;
    const offset = 94;

    const panel = this.add.graphics();
    panel.fillStyle(0xffffff, 1);
    panel.lineStyle(4, 0xcbd5e1, 1);
    panel.fillRoundedRect(930, 190, 320, 440, 28);
    panel.strokeRoundedRect(930, 190, 320, 440, 28);

    this.add
      .text(padX, 235, "YÖN TUŞLARI", {
        fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
        fontSize: "24px",
        fontStyle: "bold",
        color: "#1E293B",
      })
      .setOrigin(0.5);

    const dirs: {
      dx: number;
      dy: number;
      dr: number;
      dc: number;
      label: string;
      color: number;
    }[] = [
      { dx: 0, dy: -offset, dr: -1, dc: 0, label: "▲", color: 0x00a6a6 },
      { dx: 0, dy: offset, dr: 1, dc: 0, label: "▼", color: 0x00a6a6 },
      { dx: -offset, dy: 0, dr: 0, dc: -1, label: "◀", color: 0xffb547 },
      { dx: offset, dy: 0, dr: 0, dc: 1, label: "▶", color: 0xffb547 },
    ];

    dirs.forEach((d) => {
      const bx = padX + d.dx;
      const by = padY + d.dy;

      const bg = this.add.graphics();
      bg.fillStyle(d.color, 1);
      bg.fillRoundedRect(
        bx - btnSize / 2,
        by - btnSize / 2,
        btnSize,
        btnSize,
        20
      );

      this.add
        .text(bx, by, d.label, {
          fontSize: "34px",
          fontStyle: "bold",
          color: d.color === 0xffb547 ? "#1E293B" : "#FFFFFF",
        })
        .setOrigin(0.5);

      const zone = this.add
        .zone(bx, by, btnSize, btnSize)
        .setInteractive({ useHandCursor: true });

      zone.on("pointerdown", () => this.tryMove(d.dr, d.dc));
    });

    this.add
      .text(padX, 575, "Yıldızları topla,\nçıkış bayrağına ulaş!", {
        fontFamily: "Nunito, system-ui, sans-serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#64748B",
        align: "center",
      })
      .setOrigin(0.5);
  }

  private loadLevel(index: number) {
    this.levelIndex = index;
    this.locked = false;
    this.mapContainer.removeAll(true);
    this.starMap.clear();

    const template = this.levels[index];
    this.grid = template.map((row) => [...row]);

    const rows = this.grid.length;
    const cols = this.grid[0].length;
    const maxW = 840;
    const maxH = GAME_HEIGHT - 120;
    this.cellSize = Math.floor(Math.min(maxW / cols, maxH / rows));

    const totalW = cols * this.cellSize;
    const totalH = rows * this.cellSize;
    this.originX = 40 + (860 - totalW) / 2;
    this.originY = 92 + (GAME_HEIGHT - 110 - totalH) / 2;

    const levelLabel = this.gradeLevel === "5-8" ? "5–8. Sınıf" : "1–4. Sınıf";
    this.headerText.setText(
      `${levelLabel}  •  Bölüm ${index + 1}/${this.levels.length}  •  Hamle: ${this.moves}`
    );

    const g = this.add.graphics();
    this.mapContainer.add(g);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = this.grid[r][c];
        const x = this.originX + c * this.cellSize;
        const y = this.originY + r * this.cellSize;

        if (val === 1) {
          g.fillStyle(0x0e7490, 1);
          g.fillRoundedRect(x + 2, y + 2, this.cellSize - 4, this.cellSize - 4, 10);
          g.fillStyle(0x00a6a6, 1);
          g.fillRoundedRect(x + 4, y + 4, this.cellSize - 8, this.cellSize - 10, 8);
        } else {
          g.fillStyle(0xffffff, 1);
          g.lineStyle(1, 0xe2e8f0, 1);
          g.fillRect(x, y, this.cellSize, this.cellSize);
          g.strokeRect(x, y, this.cellSize, this.cellSize);

          // Komşu hücreye dokunarak da hareket edilebilsin
          const cellZone = this.add
            .zone(
              x + this.cellSize / 2,
              y + this.cellSize / 2,
              this.cellSize,
              this.cellSize
            )
            .setInteractive({ useHandCursor: true });
          cellZone.on("pointerdown", () => {
            const dr = r - this.playerRow;
            const dc = c - this.playerCol;
            if (Math.abs(dr) + Math.abs(dc) === 1) {
              this.tryMove(dr, dc);
            }
          });
          this.mapContainer.add(cellZone);
        }

        if (val === 2) {
          this.playerRow = r;
          this.playerCol = c;
        } else if (val === 3) {
          const flag = this.add
            .text(
              x + this.cellSize / 2,
              y + this.cellSize / 2,
              "🏁",
              { fontSize: `${Math.floor(this.cellSize * 0.62)}px` }
            )
            .setOrigin(0.5);
          this.mapContainer.add(flag);
        } else if (val === 4) {
          const star = this.add
            .text(
              x + this.cellSize / 2,
              y + this.cellSize / 2,
              "⭐",
              { fontSize: `${Math.floor(this.cellSize * 0.56)}px` }
            )
            .setOrigin(0.5);
          this.mapContainer.add(star);
          this.starMap.set(`${r}-${c}`, star);
        }
      }
    }

    // Pikseli oyuncu figürü
    const px = this.originX + this.playerCol * this.cellSize + this.cellSize / 2;
    const py = this.originY + this.playerRow * this.cellSize + this.cellSize / 2;

    this.playerSprite = this.add.container(px, py);
    const body = this.add.graphics();
    const rSize = this.cellSize * 0.36;
    body.fillStyle(0xffb547, 1);
    body.lineStyle(3, 0x0f172a, 1);
    body.fillCircle(0, 0, rSize);
    body.strokeCircle(0, 0, rSize);

    const icon = this.add
      .text(0, 0, "🤖", { fontSize: `${Math.floor(this.cellSize * 0.5)}px` })
      .setOrigin(0.5);

    this.playerSprite.add([body, icon]);
    this.mapContainer.add(this.playerSprite);
  }

  private tryMove(dr: number, dc: number) {
    if (this.locked) return;
    const nr = this.playerRow + dr;
    const nc = this.playerCol + dc;

    if (
      nr < 0 ||
      nr >= this.grid.length ||
      nc < 0 ||
      nc >= this.grid[0].length ||
      this.grid[nr][nc] === 1
    ) {
      soundFx.playWrong();
      return;
    }

    this.playerRow = nr;
    this.playerCol = nc;
    this.moves += 1;
    soundFx.playClick();

    const targetX = this.originX + nc * this.cellSize + this.cellSize / 2;
    const targetY = this.originY + nr * this.cellSize + this.cellSize / 2;

    this.tweens.add({
      targets: this.playerSprite,
      x: targetX,
      y: targetY,
      duration: 110,
      ease: "Sine.easeOut",
    });

    const levelLabel = this.gradeLevel === "5-8" ? "5–8. Sınıf" : "1–4. Sınıf";
    this.headerText.setText(
      `${levelLabel}  •  Bölüm ${this.levelIndex + 1}/${this.levels.length}  •  Hamle: ${this.moves}`
    );

    // Yıldız toplama
    const key = `${nr}-${nc}`;
    const star = this.starMap.get(key);
    if (star) {
      this.starMap.delete(key);
      star.destroy();
      soundFx.playMatch();
      this.score += 50;
      this.callbacks.onScoreChange?.(this.score);
    }

    // Çıkış kontrolü
    if (this.grid[nr][nc] === 3) {
      this.locked = true;
      this.score += 150;
      this.callbacks.onScoreChange?.(this.score);
      soundFx.playWin();

      if (this.levelIndex + 1 < this.levels.length) {
        this.time.delayedCall(600, () => {
          this.loadLevel(this.levelIndex + 1);
        });
      } else {
        this.time.delayedCall(500, () => {
          this.callbacks.onGameComplete?.({
            mode: "1p",
            score: this.score,
            summaryText: `${this.levels.length} labirent bölümünü ${this.moves} hamlede tamamladın!`,
          });
        });
      }
    }
  }
}

export async function launchMazeGame(
  container: HTMLElement,
  _mode: PlayerMode,
  callbacks: GameBridgeCallbacks,
  gradeLevel: GradeLevel = "1-4"
): Promise<PikseliGameInstance> {
  let currentGrade = gradeLevel;
  let game = new Phaser.Game(
    createBasePhaserConfig(container, new MazeScene(currentGrade, callbacks))
  );

  return {
    pause: () => game.scene.pause("MazeScene"),
    resume: () => game.scene.resume("MazeScene"),
    restart: (_nextMode?: PlayerMode, nextGrade?: GradeLevel) => {
      if (nextGrade) currentGrade = nextGrade;
      game.destroy(true);
      game = new Phaser.Game(
        createBasePhaserConfig(
          container,
          new MazeScene(currentGrade, callbacks)
        )
      );
    },
    setMuted: (muted: boolean) => soundFx.setMuted(muted),
    destroy: () => game.destroy(true),
  };
}
