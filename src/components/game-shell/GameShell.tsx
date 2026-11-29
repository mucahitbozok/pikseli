"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Users,
  User,
  Trophy,
  Info,
} from "lucide-react";
import type {
  GameMetadata,
  GameResult,
  GradeLevel,
  PikseliGameInstance,
  PlayerMode,
} from "@/types/game";
import { getGameLauncher } from "@/games/registry";

interface GameShellProps {
  game: GameMetadata;
}

export function GameShell({ game }: GameShellProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<PikseliGameInstance | null>(null);

  const defaultMode: PlayerMode = game.playerModes.includes("1p")
    ? "1p"
    : "2p";

  const [mode, setMode] = useState<PlayerMode>(defaultMode);
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>("1-4");
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [scores, setScores] = useState<{ p1: number; p2?: number }>({
    p1: 0,
    p2: mode === "2p" ? 0 : undefined,
  });
  const [result, setResult] = useState<GameResult | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  const mountGame = useCallback(
    async (targetMode: PlayerMode, targetGrade: GradeLevel) => {
      const el = containerRef.current;
      if (!el) return;

      setIsLoading(true);
      setIsPaused(false);
      setResult(null);
      setScores({ p1: 0, p2: targetMode === "2p" ? 0 : undefined });

      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }

      const launcher = getGameLauncher(game.slug);
      if (!launcher) {
        setIsLoading(false);
        return;
      }

      const instance = await launcher(
        el,
        targetMode,
        {
          onReady: () => setIsLoading(false),
          onScoreChange: (p1, p2) => setScores({ p1, p2 }),
          onGameComplete: (gameResult) => setResult(gameResult),
        },
        targetGrade
      );

      instance.setMuted(isMuted);
      instanceRef.current = instance;
      setIsLoading(false);
    },
    [game.slug, isMuted]
  );

  useEffect(() => {
    mountGame(mode, gradeLevel);
    return () => {
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.slug, mode, gradeLevel]);

  useEffect(() => {
    const onFs = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    instanceRef.current?.setMuted(next);
  };

  const handleTogglePause = () => {
    if (!instanceRef.current || result) return;
    if (isPaused) {
      instanceRef.current.resume();
      setIsPaused(false);
    } else {
      instanceRef.current.pause();
      setIsPaused(true);
    }
  };

  const handleRestart = () => {
    setResult(null);
    setIsPaused(false);
    setScores({ p1: 0, p2: mode === "2p" ? 0 : undefined });
    instanceRef.current?.restart(mode, gradeLevel);
  };

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && shellRef.current) {
        await shellRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Yoksay
    }
  };

  return (
    <div
      ref={shellRef}
      className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 bg-[#F7F5EF]"
    >
      {/* Üst Kontrol Çubuğu */}
      <div className="bg-white rounded-3xl border-2 border-slate-200/90 px-4 py-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/oyunlar"
            className="touch-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#F7F5EF] hover:bg-slate-200 text-slate-700 font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Oyunlar</span>
          </Link>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-800 leading-tight">
              {game.title}
            </h1>
            <span className="text-xs font-bold text-slate-500">
              {game.gradeRange}
            </span>
          </div>
        </div>

        {/* Mod ve Sınıf Seviyesi Seçicileri */}
        <div className="flex flex-wrap items-center gap-2">
          {game.playerModes.length > 1 && (
            <div className="inline-flex items-center bg-[#F7F5EF] p-1 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setMode("1p")}
                className={`touch-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  mode === "1p"
                    ? "bg-[#00A6A6] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <User className="w-4 h-4" />
                <span>1 Kişilik</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("2p")}
                className={`touch-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  mode === "2p"
                    ? "bg-[#FFB547] text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>2 Kişilik</span>
              </button>
            </div>
          )}

          {game.supportsGradeLevel && (
            <div className="inline-flex items-center bg-[#F7F5EF] p-1 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setGradeLevel("1-4")}
                className={`touch-btn px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  gradeLevel === "1-4"
                    ? "bg-[#63C98B] text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                1–4. Sınıf
              </button>
              <button
                type="button"
                onClick={() => setGradeLevel("5-8")}
                className={`touch-btn px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  gradeLevel === "5-8"
                    ? "bg-[#8067DC] text-white shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                5–8. Sınıf
              </button>
            </div>
          )}
        </div>

        {/* Canlı Skor */}
        <div className="flex items-center gap-2">
          {mode === "2p" ? (
            <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base">
              <span className="px-3 py-1.5 rounded-xl bg-[#00A6A6]/15 text-[#007B7B]">
                O1: {scores.p1}
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-[#FF6B6B]/15 text-[#C83232]">
                O2: {scores.p2 ?? 0}
              </span>
            </div>
          ) : (
            <div className="px-3.5 py-1.5 rounded-xl bg-[#00A6A6]/15 text-[#007B7B] font-display font-bold text-base">
              Puan: {scores.p1}
            </div>
          )}
        </div>

        {/* Kontrol Butonları */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHelp((prev) => !prev)}
            className="touch-btn p-2.5 rounded-2xl bg-[#F7F5EF] hover:bg-slate-200 text-slate-700 cursor-pointer"
            title="Nasıl Oynanır?"
          >
            <Info className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            className="touch-btn p-2.5 rounded-2xl bg-[#F7F5EF] hover:bg-slate-200 text-slate-700 cursor-pointer"
            title={isMuted ? "Sesi Aç" : "Sesi Kapat"}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-[#FF6B6B]" />
            ) : (
              <Volume2 className="w-5 h-5 text-[#00A6A6]" />
            )}
          </button>
          <button
            type="button"
            onClick={handleTogglePause}
            className="touch-btn p-2.5 rounded-2xl bg-[#F7F5EF] hover:bg-slate-200 text-slate-700 cursor-pointer"
            title={isPaused ? "Devam Et" : "Duraklat"}
          >
            {isPaused ? (
              <Play className="w-5 h-5 text-[#63C98B]" />
            ) : (
              <Pause className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="touch-btn p-2.5 rounded-2xl bg-[#FFB547]/25 hover:bg-[#FFB547]/40 text-amber-900 cursor-pointer"
            title="Yeniden Başlat"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="touch-btn p-2.5 rounded-2xl bg-[#00A6A6] hover:bg-[#008C8C] text-white cursor-pointer"
            title="Tam Ekran"
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5" />
            ) : (
              <Maximize2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Nasıl Oynanır Açılır Kutusu */}
      {showHelp && (
        <div className="bg-white rounded-3xl border-2 border-[#00A6A6]/30 p-5 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#00A6A6] mb-2">
            Nasıl Oynanır?
          </h2>
          <ul className="list-disc list-inside space-y-1 text-slate-700 font-semibold text-sm sm:text-base">
            {game.howToPlay.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Phaser Oyun Tuvali Alanı (16:9 Oran) */}
      <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-4 border-[#00A6A6]/25 bg-[#F7F5EF] shadow-xl">
        <div
          ref={containerRef}
          className="game-canvas-surface w-full h-full"
        />

        {/* Yükleniyor */}
        {isLoading && (
          <div className="absolute inset-0 bg-[#F7F5EF]/90 flex flex-col items-center justify-center gap-3 z-20">
            <div className="w-12 h-12 rounded-full border-4 border-[#00A6A6] border-t-transparent animate-spin" />
            <p className="font-display text-xl font-bold text-slate-700">
              Oyun hazırlanıyor...
            </p>
          </div>
        )}

        {/* Duraklatma Katmanı */}
        {isPaused && !result && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center gap-5 z-20 p-6">
            <h2 className="font-display text-4xl font-bold text-white">
              Oyun Duraklatıldı
            </h2>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleTogglePause}
                className="touch-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#63C98B] text-slate-900 font-display font-bold text-lg shadow-lg cursor-pointer"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Devam Et</span>
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="touch-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFB547] text-slate-900 font-display font-bold text-lg shadow-lg cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Yeniden Başlat</span>
              </button>
            </div>
          </div>
        )}

        {/* Oyun Sonu Sonuç Ekranı */}
        {result && (
          <div className="absolute inset-0 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center z-30 p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-7 text-center shadow-2xl border-4 border-[#FFB547] space-y-5">
              <div className="w-20 h-20 mx-auto rounded-full bg-[#FFB547]/20 flex items-center justify-center">
                <Trophy className="w-11 h-11 text-[#FFB547]" />
              </div>

              <div className="space-y-1">
                <h2 className="font-display text-3xl font-bold text-slate-800">
                  {result.mode === "2p"
                    ? result.winner === "draw"
                      ? "Berabere!"
                      : result.winner === "player1"
                      ? "Oyuncu 1 Kazandı!"
                      : "Oyuncu 2 Kazandı!"
                    : "Tebrikler!"}
                </h2>
                <p className="text-slate-600 font-semibold">
                  {result.summaryText}
                </p>
              </div>

              {result.mode === "2p" ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-[#00A6A6]/10 border-2 border-[#00A6A6]/30">
                    <div className="text-xs font-bold text-[#007B7B]">
                      Oyuncu 1
                    </div>
                    <div className="font-display text-3xl font-bold text-[#00A6A6]">
                      {result.player1Score ?? 0}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FF6B6B]/10 border-2 border-[#FF6B6B]/30">
                    <div className="text-xs font-bold text-[#C83232]">
                      Oyuncu 2
                    </div>
                    <div className="font-display text-3xl font-bold text-[#FF6B6B]">
                      {result.player2Score ?? 0}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#00A6A6]/10 border-2 border-[#00A6A6]/30">
                  <div className="text-sm font-bold text-[#007B7B]">
                    Toplam Puanın
                  </div>
                  <div className="font-display text-4xl font-bold text-[#00A6A6]">
                    {result.score}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="touch-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#00A6A6] hover:bg-[#008C8C] text-white font-display font-bold text-lg cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Tekrar Oyna</span>
                </button>
                <Link
                  href="/oyunlar"
                  className="touch-btn flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#F7F5EF] hover:bg-slate-200 text-slate-800 font-display font-bold text-lg"
                >
                  <span>Diğer Oyunlar</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
