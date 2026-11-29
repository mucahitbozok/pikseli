import Phaser from "phaser";
import {
  createBasePhaserConfig,
  GAME_HEIGHT,
  GAME_WIDTH,
} from "@/games/core/phaserConfig";
import { soundFx } from "@/games/core/sound";
import type {
  GameBridgeCallbacks,
  PikseliGameInstance,
  PlayerMode,
} from "@/types/game";

const POOL = [
  "🍎", "🍌", "🍇", "🍓", "🍉", "🍒",
  "🚀", "🛸", "🚂", "🚗", "🚲", "⛵",
  "🐶", "🐱", "🐸", "🦁", "🐼", "🦊",
  "⭐", "🌙", "☀️", "🌈", "🎈", "🎁",
];

const TOTAL_ROUNDS = 10;

class FindMatchScene extends Phaser.Scene {
  private mode: PlayerMode;
  private callbacks: GameBridgeCallbacks;
  private round = 0;
  private p1Score = 0;
  private p2Score = 0;
  private roundLocked = false;
  private targetSymbol = "🍎";

  private roundText!: Phaser.GameObjects.Text;
  private targetText!: Phaser.GameObjects.Text;
  private boardContainer!: Phaser.GameObjects.Container;

  constructor(mode: PlayerMode, callbacks: GameBridgeCallbacks) {
    super("FindMatchScene");
    this.mode = mode;
    this.callbacks = callbacks;
  }

  create() {
    this.round = 0;
    this.p1Score = 0;
    this.p2Score = 0;
    this.roundLocked = false;

    // İki kişilik modda orta ayırıcı çizgi
    if (this.mode === "2p") {
      const divider = this.add.graphics();
      divider.lineStyle(4, 0xcbd5e1, 1);
      divider.lineBetween(GAME_WIDTH / 2, 130, GAME_WIDTH / 2, GAME_HEIGHT - 20);

      // Oyuncu başlıkları
      this.add
        .text(GAME_WIDTH * 0.25, 42, "◀ OYUNCU 1", {
          fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
          fontSize: "28px",
          fontStyle: "bold",
          color: "#00A6A6",
        })
        .setOrigin(0.5);

      this.add
        .text(GAME_WIDTH * 0.75, 42, "OYUNCU 2 ▶", {
          fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
          fontSize: "28px",
          fontStyle: "bold",
          color: "#FF6B6B",
        })
        .setOrigin(0.5);
    }

    // Üst hedef kartı
    const targetBg = this.add.graphics();
    targetBg.fillStyle(0xffffff, 1);
    targetBg.lineStyle(5, 0xffb547, 1);
    targetBg.fillRoundedRect(GAME_WIDTH / 2 - 120, 16, 240, 110, 26);
    targetBg.strokeRoundedRect(GAME_WIDTH / 2 - 120, 16, 240, 110, 26);

    this.roundText = this.add
      .text(GAME_WIDTH / 2, 34, "", {
        fontFamily: "Nunito, system-ui, sans-serif",
        fontSize: "16px",
        fontStyle: "bold",
        color: "#64748B",
      })
      .setOrigin(0.5);

    this.targetText = this.add
      .text(GAME_WIDTH / 2, 82, "", {
        fontSize: "62px",
      })
      .setOrigin(0.5);

    this.boardContainer = this.add.container(0, 0);

    this.nextRound();
    this.callbacks.onReady?.();
    this.callbacks.onScoreChange?.(0, this.mode === "2p" ? 0 : undefined);
  }

  private nextRound() {
    this.round += 1;
    if (this.round > TOTAL_ROUNDS) {
      this.finishGame();
      return;
    }

    this.roundLocked = false;
    this.boardContainer.removeAll(true);

    const shuffled = Phaser.Utils.Array.Shuffle([...POOL]);
    this.targetSymbol = shuffled[0];

    this.roundText.setText(`TUR ${this.round} / ${TOTAL_ROUNDS} • BUNU BUL`);
    this.targetText.setText(this.targetSymbol);

    if (this.mode === "1p") {
      const items = Phaser.Utils.Array.Shuffle(shuffled.slice(0, 12));
      this.buildGrid(items, 4, 3, GAME_WIDTH / 2, 430, 170, 145, 22, 1);
    } else {
      const base9 = shuffled.slice(0, 9);
      const leftItems = Phaser.Utils.Array.Shuffle([...base9]);
      const rightItems = Phaser.Utils.Array.Shuffle([...base9]);
      this.buildGrid(leftItems, 3, 3, GAME_WIDTH * 0.25, 430, 150, 150, 18, 1);
      this.buildGrid(rightItems, 3, 3, GAME_WIDTH * 0.75, 430, 150, 150, 18, 2);
    }
  }

  private buildGrid(
    items: string[],
    cols: number,
    rows: number,
    centerX: number,
    centerY: number,
    cellW: number,
    cellH: number,
    gap: number,
    player: 1 | 2
  ) {
    const totalW = cols * cellW + (cols - 1) * gap;
    const totalH = rows * cellH + (rows - 1) * gap;
    const startX = centerX - totalW / 2 + cellW / 2;
    const startY = centerY - totalH / 2 + cellH / 2;
    const accent = player === 1 ? 0x00a6a6 : 0xff6b6b;

    items.forEach((sym, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      const x = startX + c * (cellW + gap);
      const y = startY + r * (cellH + gap);

      const box = this.add.graphics();
      box.fillStyle(0xffffff, 1);
      box.lineStyle(4, accent, 0.85);
      box.fillRoundedRect(x - cellW / 2, y - cellH / 2, cellW, cellH, 24);
      box.strokeRoundedRect(x - cellW / 2, y - cellH / 2, cellW, cellH, 24);

      const txt = this.add
        .text(x, y, sym, { fontSize: "60px" })
        .setOrigin(0.5);

      const zone = this.add
        .zone(x, y, cellW, cellH)
        .setInteractive({ useHandCursor: true });

      zone.on("pointerdown", () => {
        if (this.roundLocked) return;

        if (sym === this.targetSymbol) {
          this.roundLocked = true;
          soundFx.playMatch();
          box.clear();
          box.fillStyle(0x63c98b, 1);
          box.lineStyle(5, 0x059669, 1);
          box.fillRoundedRect(x - cellW / 2, y - cellH / 2, cellW, cellH, 24);
          box.strokeRoundedRect(x - cellW / 2, y - cellH / 2, cellW, cellH, 24);

          if (player === 1) this.p1Score += 100;
          else this.p2Score += 100;

          this.callbacks.onScoreChange?.(
            this.p1Score,
            this.mode === "2p" ? this.p2Score : undefined
          );

          this.time.delayedCall(550, () => this.nextRound());
        } else {
          soundFx.playWrong();
          if (player === 1) this.p1Score = Math.max(0, this.p1Score - 20);
          else this.p2Score = Math.max(0, this.p2Score - 20);

          this.callbacks.onScoreChange?.(
            this.p1Score,
            this.mode === "2p" ? this.p2Score : undefined
          );

          this.tweens.add({
            targets: txt,
            x: x + 8,
            duration: 55,
            yoyo: true,
            repeat: 2,
          });
        }
      });

      this.boardContainer.add([box, txt, zone]);
    });
  }

  private finishGame() {
    soundFx.playWin();
    if (this.mode === "2p") {
      const winner =
        this.p1Score > this.p2Score
          ? "player1"
          : this.p2Score > this.p1Score
          ? "player2"
          : "draw";
      this.callbacks.onGameComplete?.({
        mode: "2p",
        score: Math.max(this.p1Score, this.p2Score),
        player1Score: this.p1Score,
        player2Score: this.p2Score,
        winner,
        summaryText: `${TOTAL_ROUNDS} turluk Eşini Bul yarışı tamamlandı!`,
      });
    } else {
      this.callbacks.onGameComplete?.({
        mode: "1p",
        score: this.p1Score,
        summaryText: `${TOTAL_ROUNDS} turda tüm hedefleri yakaladın!`,
      });
    }
  }
}

export async function launchFindMatchGame(
  container: HTMLElement,
  mode: PlayerMode,
  callbacks: GameBridgeCallbacks
): Promise<PikseliGameInstance> {
  let currentMode = mode;
  let game = new Phaser.Game(
    createBasePhaserConfig(container, new FindMatchScene(currentMode, callbacks))
  );

  return {
    pause: () => game.scene.pause("FindMatchScene"),
    resume: () => game.scene.resume("FindMatchScene"),
    restart: (nextMode?: PlayerMode) => {
      if (nextMode) currentMode = nextMode;
      game.destroy(true);
      game = new Phaser.Game(
        createBasePhaserConfig(
          container,
          new FindMatchScene(currentMode, callbacks)
        )
      );
    },
    setMuted: (muted: boolean) => soundFx.setMuted(muted),
    destroy: () => game.destroy(true),
  };
}
