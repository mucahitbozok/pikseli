export type PlayerMode = "1p" | "2p";

export type GradeLevel = "1-4" | "5-8";

export type GameCategoryId =
  | "all"
  | "two-player"
  | "memory-attention"
  | "word"
  | "logic-puzzle";

export interface GameCategory {
  id: GameCategoryId;
  label: string;
  description: string;
  color: string;
  bgClass: string;
  icon: string;
}

export interface GameMetadata {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  howToPlay: string[];
  coverGradient: string;
  accentColor: string;
  icon: string;
  category: Exclude<GameCategoryId, "all">;
  playerModes: PlayerMode[];
  supportsGradeLevel?: boolean;
  gradeRange: string;
  route: string;
  isPublished: boolean;
  featured: boolean;
}

export interface GameResult {
  mode: PlayerMode;
  score: number;
  player1Score?: number;
  player2Score?: number;
  winner?: "player1" | "player2" | "draw";
  durationSeconds?: number;
  summaryText: string;
}

export interface GameBridgeCallbacks {
  onReady?: () => void;
  onScoreChange?: (p1: number, p2?: number) => void;
  onStatusChange?: (status: string) => void;
  onGameComplete?: (result: GameResult) => void;
}

export interface PikseliGameInstance {
  pause: () => void;
  resume: () => void;
  restart: (mode?: PlayerMode, gradeLevel?: GradeLevel) => void;
  setMuted: (muted: boolean) => void;
  destroy: () => void;
}
