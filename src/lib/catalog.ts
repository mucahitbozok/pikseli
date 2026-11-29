import catalogData from "@/data/catalog.json";
import categoriesData from "@/data/categories.json";
import type { GameCategory, GameMetadata } from "@/types/game";

export const CATEGORIES: GameCategory[] = categoriesData as GameCategory[];
export const GAMES: GameMetadata[] = catalogData as GameMetadata[];

export function getFeaturedGames(): GameMetadata[] {
  return GAMES.filter((g) => g.featured);
}

export function getGameBySlug(slug: string): GameMetadata | undefined {
  return GAMES.find((g) => g.slug === slug);
}

export function getCategoryById(id: string): GameCategory | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
