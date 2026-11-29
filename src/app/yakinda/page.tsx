import React from "react";
import Link from "next/link";
import { Clock, Gamepad2, Rocket } from "lucide-react";
import { GAMES } from "@/lib/catalog";
import { GameCard } from "@/components/catalog/GameCard";
import { PikseliMascot } from "@/components/brand/PikseliMascot";

export default function YakindaPage() {
  const upcomingGames = GAMES.filter((g) => !g.isPublished);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <section className="rounded-[2rem] bg-gradient-to-r from-[#8067DC] to-[#00A6A6] text-white p-6 sm:p-10 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-center md:text-left">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-sm font-extrabold">
            <Clock className="w-4 h-4" />
            Çok Yakında Yayında Olacak!
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Yakında Gelecek Oyunlar
          </h1>
          <p className="text-white/90 font-semibold text-base sm:text-lg max-w-2xl">
            PİKSELİ dünyası büyümeye devam ediyor! Aşağıdaki oyunlar çok
            yakında sınıf ve akıllı tahta kullanımına hazır olacak.
          </p>
          <div className="pt-1">
            <Link
              href="/oyunlar"
              className="touch-btn inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FFB547] hover:bg-[#f5a632] text-slate-900 font-display font-bold text-base shadow"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>Yayındaki Oyunlara Git</span>
            </Link>
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-center gap-2">
          <PikseliMascot mood="thinking" className="w-32 h-32 sm:w-36 sm:h-36" />
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold bg-white/20 px-3 py-1 rounded-full">
            <Rocket className="w-3.5 h-3.5" />
            {upcomingGames.length} yeni oyun yolda
          </span>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {upcomingGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
