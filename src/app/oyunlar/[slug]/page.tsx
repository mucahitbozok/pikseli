import React from "react";
import { notFound } from "next/navigation";
import { GAMES, getGameBySlug } from "@/lib/catalog";
import { GameShell } from "@/components/game-shell/GameShell";
import { ComingSoonGamePage } from "@/components/catalog/ComingSoonGamePage";

export function generateStaticParams() {
  return GAMES.map((game) => ({ slug: game.slug }));
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGameBySlug(slug);

  if (!game) {
    notFound();
  }

  if (game.isPublished) {
    return <GameShell game={game} />;
  }

  return <ComingSoonGamePage game={game} />;
}
