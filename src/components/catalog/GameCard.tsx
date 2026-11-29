import React from "react";
import Link from "next/link";
import {
  Layers,
  Sparkles,
  Trophy,
  Search,
  CheckCircle2,
  Puzzle,
  ListOrdered,
  Eye,
  Zap,
  Compass,
  Map,
  Shapes,
  Gamepad2,
  Users,
  User,
  Play,
  Clock,
} from "lucide-react";
import type { GameMetadata } from "@/types/game";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  sparkles: Sparkles,
  trophy: Trophy,
  search: Search,
  "check-circle": CheckCircle2,
  puzzle: Puzzle,
  "list-ordered": ListOrdered,
  eye: Eye,
  zap: Zap,
  compass: Compass,
  map: Map,
  shapes: Shapes,
};

export function GameCard({ game }: { game: GameMetadata }) {
  const Icon = ICON_MAP[game.icon] ?? Gamepad2;
  const supports2P = game.playerModes.includes("2p");
  const supports1P = game.playerModes.includes("1p");

  return (
    <div className="group bg-white rounded-3xl border-2 border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col">
      {/* Kapak Alanı */}
      <div
        className={`relative h-40 bg-gradient-to-br ${game.coverGradient} p-5 flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-white/15" />
        <div className="absolute -left-4 -bottom-4 w-20 h-20 rounded-full bg-white/10" />

        <div className="relative z-10 w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
          <Icon className="w-11 h-11 text-white drop-shadow" />
        </div>

        {/* Durum Rozeti */}
        <div className="absolute top-3 right-3">
          {game.isPublished ? (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#63C98B] text-slate-900 text-xs font-extrabold shadow">
              <Play className="w-3 h-3 fill-current" />
              Oyna
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-slate-700 text-xs font-extrabold shadow">
              <Clock className="w-3 h-3" />
              Yakında
            </span>
          )}
        </div>

        {/* Sınıf Seviyesi */}
        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 rounded-xl bg-slate-900/45 text-white text-xs font-bold backdrop-blur-sm">
            {game.gradeRange}
          </span>
        </div>
      </div>

      {/* İçerik */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-800 mb-1.5">
            {game.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {game.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5 flex-wrap">
            {supports1P && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#00A6A6]/10 text-[#007B7B] text-xs font-bold">
                <User className="w-3.5 h-3.5" />
                1 Kişilik
              </span>
            )}
            {supports2P && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#FFB547]/20 text-amber-900 text-xs font-bold">
                <Users className="w-3.5 h-3.5" />
                2 Kişilik
              </span>
            )}
          </div>

          {game.isPublished ? (
            <Link
              href={game.route}
              className="touch-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#00A6A6] hover:bg-[#008C8C] text-white text-sm font-extrabold shadow-sm transition-colors"
            >
              <span>Başlat</span>
              <Play className="w-4 h-4 fill-current" />
            </Link>
          ) : (
            <Link
              href={game.route}
              className="touch-btn inline-flex items-center gap-1 px-3.5 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-bold transition-colors"
            >
              Detay
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
