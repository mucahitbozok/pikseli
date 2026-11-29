import type {
  GameBridgeCallbacks,
  GradeLevel,
  PikseliGameInstance,
  PlayerMode,
} from "@/types/game";

export type GameLauncher = (
  container: HTMLElement,
  mode: PlayerMode,
  callbacks: GameBridgeCallbacks,
  gradeLevel?: GradeLevel
) => Promise<PikseliGameInstance>;

const GAME_LOADERS: Record<string, GameLauncher> = {
  "hafiza-kartlari": async (container, mode, callbacks, gradeLevel = "1-4") => {
    const mod = await import("./hafiza-kartlari/MemoryGame");
    return mod.launchMemoryGame(container, mode, callbacks, gradeLevel);
  },
  "esini-bul": async (container, mode, callbacks) => {
    const mod = await import("./esini-bul/FindMatchGame");
    return mod.launchFindMatchGame(container, mode, callbacks);
  },
  "bilgi-duellosu": async (container, mode, callbacks, gradeLevel = "1-4") => {
    const mod = await import("./bilgi-duellosu/QuizDuelGame");
    return mod.launchQuizDuelGame(container, mode, callbacks, gradeLevel);
  },
  labirent: async (container, mode, callbacks, gradeLevel = "1-4") => {
    const mod = await import("./labirent/MazeGame");
    return mod.launchMazeGame(container, mode, callbacks, gradeLevel);
  },
};

export function hasGameLauncher(slug: string): boolean {
  return slug in GAME_LOADERS;
}

export function getGameLauncher(slug: string): GameLauncher | null {
  return GAME_LOADERS[slug] ?? null;
}
