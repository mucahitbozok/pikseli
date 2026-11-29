import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Sparkles,
  User,
  Users,
  Gamepad2,
  Rocket,
} from "lucide-react";
import type { GameMetadata } from "@/types/game";
import { GAMES } from "@/lib/catalog";
import { PikseliMascot } from "@/components/brand/PikseliMascot";
import { GameCard } from "./GameCard";

export function ComingSoonGamePage({ game }: { game: GameMetadata }) {
  const publishedGames = GAMES.filter((g) => g.isPublished);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Ana Çok Yakında Kartı */}
      <section className="relative overflow-hidden rounded-[2rem] bg-white border-4 border-[#FFB547]/60 shadow-xl p-6 sm:p-10">
        <div
          className={`absolute inset-x-0 top-0 h-3 bg-gradient-to-r ${game.coverGradient}`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Sol: Maskot */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center text-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-[#FFB547]/25 blur-2xl rounded-full" />
              <PikseliMascot
                mood="thinking"
                className="relative w-36 h-36 sm:w-44 sm:h-44"
              />
            </div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFB547]/25 text-amber-900 font-extrabold text-sm">
              <Rocket className="w-4 h-4 text-amber-700" />
              Hazırlık Aşamasında
            </span>
          </div>

          {/* Sağ: Oyun Bilgisi ve Çok Yakında Mesajı */}
          <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#8067DC]/15 text-[#5B21B6] font-display font-bold text-sm sm:text-base">
              <Clock className="w-4 h-4" />
              <span>Çok Yakında Yayında Olacak!</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-slate-800">
                {game.title}
              </h1>
              <p className="text-slate-600 font-semibold text-base sm:text-lg">
                {game.shortDescription}
              </p>
            </div>

            {/* Rozetler */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm">
                {game.gradeRange}
              </span>
              {game.playerModes.includes("1p") && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00A6A6]/10 text-[#007B7B] font-bold text-sm">
                  <User className="w-4 h-4" />1 Kişilik
                </span>
              )}
              {game.playerModes.includes("2p") && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FFB547]/20 text-amber-900 font-bold text-sm">
                  <Users className="w-4 h-4" />2 Kişilik
                </span>
              )}
            </div>

            {/* Nasıl Oynanacak */}
            <div className="bg-[#F7F5EF] rounded-2xl p-5 text-left border border-slate-200 space-y-2">
              <h2 className="font-display font-bold text-slate-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FFB547]" />
                <span>Bu Oyunda Neler Olacak?</span>
              </h2>
              <ul className="list-disc list-inside text-slate-600 font-semibold space-y-1 text-sm sm:text-base">
                {game.howToPlay.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-1">
              <Link
                href="/oyunlar"
                className="touch-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#00A6A6] hover:bg-[#008C8C] text-white font-display font-bold text-lg shadow-md transition-colors"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>Açık Oyunları Gör</span>
              </Link>
              <Link
                href="/yakinda"
                className="touch-btn inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F7F5EF] hover:bg-slate-200 text-slate-700 font-display font-bold text-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Yakında Gelecekler</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hemen Oynayabileceğin Oyunlar */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
              Şimdi Oynayabileceğin Oyunlar
            </h2>
            <p className="text-slate-600 font-semibold text-sm sm:text-base">
              {game.title} hazırlanırken bu oyunları hemen deneyebilirsin!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {publishedGames.map((item) => (
            <GameCard key={item.id} game={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
