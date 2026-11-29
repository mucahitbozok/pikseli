import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Users, User } from "lucide-react";
import { GAMES, getGameBySlug } from "@/lib/catalog";
import { GameShell } from "@/components/game-shell/GameShell";
import { PikseliMascot } from "@/components/brand/PikseliMascot";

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

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-[2rem] border-2 border-slate-200 p-8 sm:p-10 shadow-lg text-center space-y-6">
        <div className="flex justify-center">
          <PikseliMascot mood="thinking" className="w-32 h-32" />
        </div>

        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFB547]/25 text-amber-900 font-extrabold text-sm">
            <Clock className="w-4 h-4" />
            Yakında PİKSELİ&apos;de!
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-800">
            {game.title}
          </h1>
          <p className="text-slate-600 font-semibold text-lg">
            {game.shortDescription}
          </p>
        </div>

        <div className="flex justify-center gap-2 flex-wrap">
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm">
            {game.gradeRange}
          </span>
          {game.playerModes.includes("1p") && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#00A6A6]/10 text-[#007B7B] font-bold text-sm">
              <User className="w-4 h-4" />1 Kişilik
            </span>
          )}
          {game.playerModes.includes("2p") && (
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFB547]/20 text-amber-900 font-bold text-sm">
              <Users className="w-4 h-4" />2 Kişilik
            </span>
          )}
        </div>

        <div className="bg-[#F7F5EF] rounded-2xl p-5 text-left space-y-2">
          <h2 className="font-display font-bold text-slate-800">
            Nasıl Oynanacak?
          </h2>
          <ul className="list-disc list-inside text-slate-600 font-semibold space-y-1">
            {game.howToPlay.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <Link
          href="/oyunlar"
          className="touch-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#00A6A6] hover:bg-[#008C8C] text-white font-display font-bold text-lg shadow-md"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Açık Oyunlara Dön</span>
        </Link>
      </div>
    </div>
  );
}
