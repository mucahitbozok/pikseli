import React from "react";
import Link from "next/link";
import {
  Gamepad2,
  Users,
  Brain,
  Type,
  Lightbulb,
  Compass,
  GraduationCap,
  ArrowRight,
  Star,
} from "lucide-react";
import { PikseliMascot } from "@/components/brand/PikseliMascot";
import { GameCard } from "@/components/catalog/GameCard";
import { CATEGORIES, getFeaturedGames } from "@/lib/catalog";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  gamepad: Gamepad2,
  users: Users,
  brain: Brain,
  type: Type,
  lightbulb: Lightbulb,
};

export default function HomePage() {
  const featuredGames = getFeaturedGames();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-12">
      {/* Hero Banner - Marka görselindeki 'Haydi, Oyun Zamanı!' düzeni */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#00A6A6] via-[#0EA5E9] to-[#8067DC] text-white shadow-xl p-6 sm:p-10 lg:p-12">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10" />
        <div className="absolute left-1/3 -bottom-16 w-64 h-64 rounded-full bg-[#FFB547]/20" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-extrabold tracking-wide">
              1–8. Sınıf Eğitici Oyun Platformu
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-sm">
              Haydi, <span className="text-[#FFB547]">Oyun Zamanı!</span>
            </h1>
            <p className="text-lg sm:text-xl font-bold text-white/95">
              Eğlenerek öğrenmenin adresi! Akıllı tahta, tablet ve bilgisayarda
              üyelik gerektirmeden hemen oyna.
            </p>
          </div>

          {/* Orta Maskot */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full" />
              <PikseliMascot
                mood="cheer"
                className="relative w-40 h-40 sm:w-48 sm:h-48 drop-shadow-xl"
              />
            </div>
          </div>

          {/* Sağ Yönlendirme Butonları: Oyna / Keşfet / Öğren */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <Link
              href="/oyunlar"
              className="touch-btn flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#FFB547] hover:bg-[#f5a632] text-slate-900 font-display font-bold text-xl shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Gamepad2 className="w-7 h-7" />
              <span>Oyna</span>
            </Link>
            <Link
              href="/#kategoriler"
              className="touch-btn flex items-center gap-3 px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-display font-bold text-xl shadow-lg transition-transform hover:scale-[1.02]"
            >
              <Compass className="w-7 h-7 text-[#00A6A6]" />
              <span>Keşfet</span>
            </Link>
            <Link
              href="/oyunlar?kategori=two-player"
              className="touch-btn flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#63C98B] hover:bg-[#52b87b] text-slate-900 font-display font-bold text-xl shadow-lg transition-transform hover:scale-[1.02]"
            >
              <GraduationCap className="w-7 h-7" />
              <span>Öğren</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Kategoriler */}
      <section id="kategoriler" className="space-y-5 scroll-mt-24">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
            Kategoriler
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.icon] ?? Gamepad2;
            const href =
              cat.id === "all" ? "/oyunlar" : `/oyunlar?kategori=${cat.id}`;
            return (
              <Link
                key={cat.id}
                href={href}
                style={{ backgroundColor: cat.color }}
                className="touch-btn group rounded-3xl p-5 text-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center text-center gap-3"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/25 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <span className="font-display font-bold text-base sm:text-lg leading-snug">
                  {cat.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Öne Çıkan Oyunlar */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Star className="w-7 h-7 text-[#FFB547] fill-[#FFB547]" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800">
              Öne Çıkan Oyunlar
            </h2>
          </div>

          <Link
            href="/oyunlar"
            className="touch-btn inline-flex items-center gap-1.5 text-[#00A6A6] hover:text-[#007B7B] font-extrabold text-base"
          >
            <span>Tümünü Gör</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}
