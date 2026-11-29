"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Users, User, Gamepad2 } from "lucide-react";
import { CATEGORIES, GAMES } from "@/lib/catalog";
import { GameCard } from "./GameCard";
import type { GameCategoryId, PlayerMode } from "@/types/game";

export function CatalogExplorer() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get("kategori") as GameCategoryId) || "all";

  const [selectedCategory, setSelectedCategory] =
    useState<GameCategoryId>(initialCat);
  const [selectedMode, setSelectedMode] = useState<"all" | PlayerMode>("all");
  const [query, setQuery] = useState("");
  const [onlyPublished, setOnlyPublished] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get("kategori") as GameCategoryId | null;
    if (paramCat && CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const filteredGames = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return GAMES.filter((game) => {
      if (onlyPublished && !game.isPublished) return false;

      if (selectedCategory !== "all") {
        if (selectedCategory === "two-player") {
          if (!game.playerModes.includes("2p")) return false;
        } else if (game.category !== selectedCategory) {
          return false;
        }
      }

      if (selectedMode !== "all" && !game.playerModes.includes(selectedMode)) {
        return false;
      }

      if (q) {
        const haystack = `${game.title} ${game.shortDescription}`.toLocaleLowerCase("tr-TR");
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [selectedCategory, selectedMode, query, onlyPublished]);

  return (
    <div className="space-y-8">
      {/* Arama ve Filtre Çubuğu */}
      <div className="bg-white rounded-3xl border-2 border-slate-200/80 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Arama Kutusu */}
          <div className="lg:col-span-6 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Oyun ara... (ör. Hafıza, Eşini Bul, Düello)"
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#F7F5EF] border-2 border-slate-200 focus:border-[#00A6A6] focus:outline-none font-semibold text-slate-800"
            />
          </div>

          {/* Oyuncu Modu Filtresi */}
          <div className="lg:col-span-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedMode("all")}
              className={`touch-btn inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl font-bold text-sm cursor-pointer transition-colors ${
                selectedMode === "all"
                  ? "bg-slate-800 text-white"
                  : "bg-[#F7F5EF] text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Tümü</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedMode("1p")}
              className={`touch-btn inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl font-bold text-sm cursor-pointer transition-colors ${
                selectedMode === "1p"
                  ? "bg-[#00A6A6] text-white"
                  : "bg-[#F7F5EF] text-slate-700 hover:bg-slate-200"
              }`}
            >
              <User className="w-4 h-4" />
              <span>1 Kişilik</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedMode("2p")}
              className={`touch-btn inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl font-bold text-sm cursor-pointer transition-colors ${
                selectedMode === "2p"
                  ? "bg-[#FFB547] text-slate-900"
                  : "bg-[#F7F5EF] text-slate-700 hover:bg-slate-200"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>2 Kişilik</span>
            </button>
          </div>

          {/* Sadece Yayında Olanlar */}
          <div className="lg:col-span-2 flex lg:justify-end">
            <label className="touch-btn inline-flex items-center gap-2 cursor-pointer select-none font-bold text-sm text-slate-700">
              <input
                type="checkbox"
                checked={onlyPublished}
                onChange={(e) => setOnlyPublished(e.target.checked)}
                className="w-5 h-5 accent-[#00A6A6] rounded"
              />
              <span>Hemen Oyna</span>
            </label>
          </div>
        </div>

        {/* Kategori Sekmeleri */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                style={active ? { backgroundColor: cat.color } : undefined}
                className={`touch-btn px-4 py-2.5 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
                  active
                    ? "text-white shadow-sm"
                    : "bg-[#F7F5EF] text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sonuçlar */}
      {filteredGames.length === 0 ? (
        <div className="bg-white rounded-3xl border-2 border-dashed border-slate-300 p-12 text-center space-y-2">
          <p className="font-display text-2xl font-bold text-slate-700">
            Aradığın kriterlere uygun oyun bulunamadı
          </p>
          <p className="text-slate-500 font-semibold">
            Farklı bir kategori veya arama kelimesi deneyebilirsin.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </div>
  );
}
