import Phaser from "phaser";
import questionsData from "@/data/content/bilgi-duellosu.json";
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

interface QuizQuestion {
  id: number;
  gradeLevel: GradeLevel;
  question: string;
  options: string[];
  correctIndex: number;
}

const QUESTIONS_PER_MATCH = 8;

class QuizDuelScene extends Phaser.Scene {
  private gradeLevel: GradeLevel;
  private callbacks: GameBridgeCallbacks;
  private questions: QuizQuestion[] = [];
  private qIndex = 0;
  private p1Score = 0;
  private p2Score = 0;
  private roundLocked = false;
  private p1Blocked = false;
  private p2Blocked = false;

  private roundLabel!: Phaser.GameObjects.Text;
  private questionText!: Phaser.GameObjects.Text;
  private statusText!: Phaser.GameObjects.Text;
  private optionsContainer!: Phaser.GameObjects.Container;

  constructor(gradeLevel: GradeLevel, callbacks: GameBridgeCallbacks) {
    super("QuizDuelScene");
    this.gradeLevel = gradeLevel;
    this.callbacks = callbacks;
  }

  create() {
    const filtered = (questionsData as QuizQuestion[]).filter(
      (q) => q.gradeLevel === this.gradeLevel
    );
    const pool =
      filtered.length > 0 ? filtered : (questionsData as QuizQuestion[]);
    const all = Phaser.Utils.Array.Shuffle([...pool]);
    this.questions = all.slice(0, QUESTIONS_PER_MATCH);
    this.qIndex = 0;
    this.p1Score = 0;
    this.p2Score = 0;

    // Orta ayırıcı
    const divider = this.add.graphics();
    divider.lineStyle(4, 0xcbd5e1, 1);
    divider.lineBetween(GAME_WIDTH / 2, 210, GAME_WIDTH / 2, GAME_HEIGHT - 20);

    // Oyuncu Başlıkları
    this.add
      .text(GAME_WIDTH * 0.25, 225, "◀ OYUNCU 1", {
        fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#00A6A6",
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH * 0.75, 225, "OYUNCU 2 ▶", {
        fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#FF6B6B",
      })
      .setOrigin(0.5);

    // Soru Kutusu
    const qBox = this.add.graphics();
    qBox.fillStyle(0xffffff, 1);
    qBox.lineStyle(5, 0x8067dc, 1);
    qBox.fillRoundedRect(60, 20, GAME_WIDTH - 120, 170, 28);
    qBox.strokeRoundedRect(60, 20, GAME_WIDTH - 120, 170, 28);

    this.roundLabel = this.add
      .text(GAME_WIDTH / 2, 46, "", {
        fontFamily: "Nunito, system-ui, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#8067DC",
      })
      .setOrigin(0.5);

    this.questionText = this.add
      .text(GAME_WIDTH / 2, 108, "", {
        fontFamily: "Fredoka, Nunito, system-ui, sans-serif",
        fontSize: "30px",
        fontStyle: "bold",
        color: "#1E293B",
        align: "center",
        wordWrap: { width: GAME_WIDTH - 200 },
      })
      .setOrigin(0.5);

    this.statusText = this.add
      .text(GAME_WIDTH / 2, 166, "", {
        fontFamily: "Nunito, system-ui, sans-serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: "#00A6A6",
      })
      .setOrigin(0.5);

    this.optionsContainer = this.add.container(0, 0);

    this.showQuestion();
    this.callbacks.onReady?.();
    this.callbacks.onScoreChange?.(0, 0);
  }

  private showQuestion() {
    if (this.qIndex >= this.questions.length) {
      this.finishGame();
      return;
    }

    this.roundLocked = false;
    this.p1Blocked = false;
    this.p2Blocked = false;
    this.optionsContainer.removeAll(true);

    const q = this.questions[this.qIndex];
    const levelLabel = this.gradeLevel === "5-8" ? "5–8. SINIF" : "1–4. SINIF";
    this.roundLabel.setText(
      `${levelLabel}  •  SORU ${this.qIndex + 1} / ${this.questions.length}`
    );
    this.questionText.setText(q.question);
    this.statusText
      .setText("İlk doğru cevabı veren puanı kapar!")
      .setColor("#64748B");

    this.buildPlayerOptions(q, 1, GAME_WIDTH * 0.25);
    this.buildPlayerOptions(q, 2, GAME_WIDTH * 0.75);
  }

  private buildPlayerOptions(
    q: QuizQuestion,
    player: 1 | 2,
    centerX: number
  ) {
    const btnW = 500;
    const btnH = 88;
    const startY = 305;
    const gapY = 18;
    const accent = player === 1 ? 0x00a6a6 : 0xff6b6b;
    const letters = ["A", "B", "C", "D"];

    q.options.forEach((opt, idx) => {
      const y = startY + idx * (btnH + gapY);
      const left = centerX - btnW / 2;
      const top = y - btnH / 2;

      const bg = this.add.graphics();
      bg.fillStyle(0xffffff, 1);
      bg.lineStyle(4, accent, 0.9);
      bg.fillRoundedRect(left, top, btnW, btnH, 22);
      bg.strokeRoundedRect(left, top, btnW, btnH, 22);

      const label = this.add
        .text(left + 26, y, `${letters[idx]})  ${opt}`, {
          fontFamily: "Nunito, system-ui, sans-serif",
          fontSize: "24px",
          fontStyle: "bold",
          color: "#1E293B",
          wordWrap: { width: btnW - 52 },
        })
        .setOrigin(0, 0.5);

      const zone = this.add
        .zone(centerX, y, btnW, btnH)
        .setInteractive({ useHandCursor: true });

      zone.on("pointerdown", () => {
        if (this.roundLocked) return;
        if (player === 1 && this.p1Blocked) return;
        if (player === 2 && this.p2Blocked) return;

        if (idx === q.correctIndex) {
          this.roundLocked = true;
          soundFx.playMatch();
          bg.clear();
          bg.fillStyle(0x63c98b, 1);
          bg.lineStyle(5, 0x059669, 1);
          bg.fillRoundedRect(left, top, btnW, btnH, 22);
          bg.strokeRoundedRect(left, top, btnW, btnH, 22);

          if (player === 1) this.p1Score += 100;
          else this.p2Score += 100;

          this.callbacks.onScoreChange?.(this.p1Score, this.p2Score);
          this.statusText
            .setText(`Oyuncu ${player} doğru bildi! (+100)`)
            .setColor("#059669");

          this.time.delayedCall(900, () => {
            this.qIndex += 1;
            this.showQuestion();
          });
        } else {
          soundFx.playWrong();
          bg.clear();
          bg.fillStyle(0xfee2e2, 1);
          bg.lineStyle(4, 0xef4444, 1);
          bg.fillRoundedRect(left, top, btnW, btnH, 22);
          bg.strokeRoundedRect(left, top, btnW, btnH, 22);

          if (player === 1) {
            this.p1Blocked = true;
            this.p1Score = Math.max(0, this.p1Score - 25);
          } else {
            this.p2Blocked = true;
            this.p2Score = Math.max(0, this.p2Score - 25);
          }

          this.callbacks.onScoreChange?.(this.p1Score, this.p2Score);

          if (this.p1Blocked && this.p2Blocked) {
            this.roundLocked = true;
            this.statusText
              .setText(`Doğru cevap: ${q.options[q.correctIndex]}`)
              .setColor("#E11D48");
            this.time.delayedCall(1200, () => {
              this.qIndex += 1;
              this.showQuestion();
            });
          } else {
            this.statusText
              .setText(`Oyuncu ${player} yanıldı! Sıra rakibinde.`)
              .setColor("#D97706");
          }
        }
      });

      this.optionsContainer.add([bg, label, zone]);
    });
  }

  private finishGame() {
    soundFx.playWin();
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
      summaryText: `${this.questions.length} soruluk Bilgi Düellosu tamamlandı!`,
    });
  }
}

export async function launchQuizDuelGame(
  container: HTMLElement,
  _mode: PlayerMode,
  callbacks: GameBridgeCallbacks,
  gradeLevel: GradeLevel = "1-4"
): Promise<PikseliGameInstance> {
  let currentGrade = gradeLevel;
  let game = new Phaser.Game(
    createBasePhaserConfig(container, new QuizDuelScene(currentGrade, callbacks))
  );

  return {
    pause: () => game.scene.pause("QuizDuelScene"),
    resume: () => game.scene.resume("QuizDuelScene"),
    restart: (_nextMode?: PlayerMode, nextGrade?: GradeLevel) => {
      if (nextGrade) currentGrade = nextGrade;
      game.destroy(true);
      game = new Phaser.Game(
        createBasePhaserConfig(
          container,
          new QuizDuelScene(currentGrade, callbacks)
        )
      );
    },
    setMuted: (muted: boolean) => soundFx.setMuted(muted),
    destroy: () => game.destroy(true),
  };
}
