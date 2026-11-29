import Phaser from "phaser";
import {
  createBasePhaserConfig,
  GAME_WIDTH,
} from "@/games/core/phaserConfig";
import { soundFx } from "@/games/core/sound";
import type {
  GameBridgeCallbacks,
  GradeLevel,
  PikseliGameInstance,
  PlayerMode,
} from "@/types/game";

interface CardItem {
  id: number;
  symbol: string;
  color: number;
  bg: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  isFlipped: boolean;
  isMatched: boolean;
  x: number;
  y: number;
}

const SYMBOLS = [
  { symbol: "🍎", color: 0xff6b6b },
  { symbol: "🚀", color: 0x00a6a6 },
  { symbol: "⭐", color: 0xffb547 },
  { symbol: "🎨", color: 0x8067dc },
  { symbol: "🧩", color: 0x63c98b },
  { symbol: "🦉", color: 0x0ea5e9 },
  { symbol: "🎈", color: 0xf43f5e },
  { symbol: "🌍", color: 0x10b981 },
];

class MemoryScene extends Phaser.Scene {
  private mode: PlayerMode;
  private gradeLevel: GradeLevel;
  private callbacks: GameBridgeCallbacks;
  private cards: CardItem[] = [];
  private flipped: CardItem[] = [];
  private locked = false;
  private currentPlayer: 1 | 2 = 1;
  private p1Score = 0;
  private p2Score = 0;
  private moves = 0;
  private matchedPairs = 0;
  private totalPairs = 6;
  private bannerText!: Phaser.GameObjects.Text;
  private bannerBg!: Phaser.GameObjects.Graphics;

  constructor(
    mode: PlayerMode,
    gradeLevel: GradeLevel,
    callbacks: GameBridgeCallbacks
  ) {
    super("MemoryScene");
    this.mode = mode;
    this.gradeLevel = gradeLevel;
    this.callbacks = callbacks;
  }

  create() {
    this.cards = [];
    this.flipped = [];
    this.locked = false;
    this.currentPlayer = 1;
    this.p1Score = 0;
    this.p2Score = 0;
    this.moves = 0;
    this.matchedPairs = 0;

    const isAdvanced = this.gradeLevel === "5-8";
    this.totalPairs = isAdvanced ? 8 : 6;
    const activeSymbols = SYMBOLS.slice(0, this.totalPairs);

    // Üst durum çubuğu
    this.bannerBg = this.add.graphics();
    this.bannerText = this.add
      .text(GAME_WIDTH / 2, 46, "", {
        fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
        fontSize: "26px",
        fontStyle: "bold",
        color: "#FFFFFF",
      })
      .setOrigin(0.5);

    this.updateBanner();

    const deck = [...activeSymbols, ...activeSymbols];
    Phaser.Utils.Array.Shuffle(deck);

    const cols = 4;
    const cardW = isAdvanced ? 175 : 190;
    const cardH = isAdvanced ? 128 : 165;
    const gapX = 26;
    const gapY = isAdvanced ? 18 : 24;
    const totalW = cols * cardW + (cols - 1) * gapX;
    const startX = (GAME_WIDTH - totalW) / 2 + cardW / 2;
    const startY = isAdvanced ? 155 : 185;

    deck.forEach((item, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);

      const bg = this.add.graphics();
      const label = this.add
        .text(x, y, "?", {
          fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
          fontSize: isAdvanced ? "50px" : "64px",
          fontStyle: "bold",
          color: "#FFFFFF",
        })
        .setOrigin(0.5);

      const card: CardItem = {
        id: index,
        symbol: item.symbol,
        color: item.color,
        bg,
        label,
        isFlipped: false,
        isMatched: false,
        x,
        y,
      };

      this.drawCard(card, cardW, cardH);

      const hitZone = this.add
        .zone(x, y, cardW, cardH)
        .setInteractive({ useHandCursor: true });

      hitZone.on("pointerdown", () => this.handleCardTap(card, cardW, cardH));

      this.cards.push(card);
    });

    this.callbacks.onReady?.();
    this.callbacks.onScoreChange?.(0, this.mode === "2p" ? 0 : undefined);
  }

  private drawCard(card: CardItem, w: number, h: number) {
    card.bg.clear();
    const left = card.x - w / 2;
    const top = card.y - h / 2;
    const symbolSize = this.gradeLevel === "5-8" ? 56 : 68;
    const qSize = this.gradeLevel === "5-8" ? 48 : 58;

    if (card.isMatched) {
      card.bg.fillStyle(0xffffff, 1);
      card.bg.lineStyle(5, 0x63c98b, 1);
      card.bg.fillRoundedRect(left, top, w, h, 24);
      card.bg.strokeRoundedRect(left, top, w, h, 24);
      card.label.setText(card.symbol).setFontSize(symbolSize);
    } else if (card.isFlipped) {
      card.bg.fillStyle(0xffffff, 1);
      card.bg.lineStyle(5, card.color, 1);
      card.bg.fillRoundedRect(left, top, w, h, 24);
      card.bg.strokeRoundedRect(left, top, w, h, 24);
      card.label.setText(card.symbol).setFontSize(symbolSize);
    } else {
      card.bg.fillStyle(0x00a6a6, 1);
      card.bg.lineStyle(4, 0x0e7490, 1);
      card.bg.fillRoundedRect(left, top, w, h, 24);
      card.bg.strokeRoundedRect(left, top, w, h, 24);
      card.label.setText("?").setFontSize(qSize).setColor("#FFFFFF");
    }
  }

  private updateBanner() {
    this.bannerBg.clear();
    const levelLabel = this.gradeLevel === "5-8" ? "5–8. Sınıf" : "1–4. Sınıf";
    if (this.mode === "2p") {
      const isP1 = this.currentPlayer === 1;
      const color = isP1 ? 0x00a6a6 : 0xff6b6b;
      this.bannerBg.fillStyle(color, 1);
      this.bannerBg.fillRoundedRect(GAME_WIDTH / 2 - 290, 18, 580, 56, 20);
      this.bannerText.setText(
        isP1
          ? `◀ Sıra: Oyuncu 1  •  ${levelLabel}`
          : `Sıra: Oyuncu 2 ▶  •  ${levelLabel}`
      );
    } else {
      this.bannerBg.fillStyle(0x8067dc, 1);
      this.bannerBg.fillRoundedRect(GAME_WIDTH / 2 - 290, 18, 580, 56, 20);
      this.bannerText.setText(
        `${levelLabel}  •  Hamle: ${this.moves}  •  Eşleşme: ${this.matchedPairs}/${this.totalPairs}`
      );
    }
  }

  private handleCardTap(card: CardItem, w: number, h: number) {
    if (this.locked || card.isFlipped || card.isMatched) return;

    soundFx.playFlip();
    card.isFlipped = true;
    this.drawCard(card, w, h);
    this.flipped.push(card);

    if (this.flipped.length < 2) return;

    this.locked = true;
    this.moves += 1;

    const [first, second] = this.flipped;
    if (first.symbol === second.symbol) {
      soundFx.playMatch();
      first.isMatched = true;
      second.isMatched = true;
      this.drawCard(first, w, h);
      this.drawCard(second, w, h);

      this.matchedPairs += 1;
      if (this.mode === "2p") {
        if (this.currentPlayer === 1) this.p1Score += 100;
        else this.p2Score += 100;
      } else {
        this.p1Score += 100;
      }

      this.callbacks.onScoreChange?.(
        this.p1Score,
        this.mode === "2p" ? this.p2Score : undefined
      );

      this.flipped = [];
      this.locked = false;
      this.updateBanner();

      if (this.matchedPairs === this.totalPairs) {
        this.finishGame();
      }
    } else {
      this.time.delayedCall(750, () => {
        soundFx.playWrong();
        first.isFlipped = false;
        second.isFlipped = false;
        this.drawCard(first, w, h);
        this.drawCard(second, w, h);
        this.flipped = [];
        if (this.mode === "2p") {
          this.currentPlayer = this.currentPlayer === 1 ? 2 : 1;
        }
        this.locked = false;
        this.updateBanner();
      });
    }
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
        summaryText: `Toplam ${this.moves} hamlede tüm kartlar eşleştirildi!`,
      });
    } else {
      const par = this.totalPairs * 2 + 2;
      const bonus = Math.max(0, (par - this.moves) * 20);
      const total = this.p1Score + bonus;
      this.callbacks.onScoreChange?.(total);
      this.callbacks.onGameComplete?.({
        mode: "1p",
        score: total,
        summaryText: `${this.moves} hamlede tüm çiftleri buldun! (+${bonus} hız bonusu)`,
      });
    }
  }
}

export async function launchMemoryGame(
  container: HTMLElement,
  mode: PlayerMode,
  callbacks: GameBridgeCallbacks,
  gradeLevel: GradeLevel = "1-4"
): Promise<PikseliGameInstance> {
  let currentMode = mode;
  let currentGrade = gradeLevel;
  let game = new Phaser.Game(
    createBasePhaserConfig(
      container,
      new MemoryScene(currentMode, currentGrade, callbacks)
    )
  );

  return {
    pause: () => {
      game.scene.pause("MemoryScene");
    },
    resume: () => {
      game.scene.resume("MemoryScene");
    },
    restart: (nextMode?: PlayerMode, nextGrade?: GradeLevel) => {
      if (nextMode) currentMode = nextMode;
      if (nextGrade) currentGrade = nextGrade;
      game.destroy(true);
      game = new Phaser.Game(
        createBasePhaserConfig(
          container,
          new MemoryScene(currentMode, currentGrade, callbacks)
        )
      );
    },
    setMuted: (muted: boolean) => {
      soundFx.setMuted(muted);
    },
    destroy: () => {
      game.destroy(true);
    },
  };
}
