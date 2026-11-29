"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Gamepad2,
  Users,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { PikseliLogo } from "@/components/brand/PikseliLogo";

const NAV_ITEMS = [
  { href: "/", label: "Ana Sayfa", icon: Home },
  { href: "/oyunlar", label: "Oyunlar", icon: Gamepad2 },
  { href: "/oyunlar?kategori=two-player", label: "İki Kişilik Oyunlar", icon: Users },
  { href: "/#kategoriler", label: "Kategoriler", icon: LayoutGrid },
];

export function Navbar() {
  const pathname = usePathname();
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Tarayıcı tam ekran izni reddedilirse sessizce geç
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-[#00A6A6]/15 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0 focus:outline-none">
          <PikseliLogo compact />
        </Link>

        <nav className="hidden md:flex items-center gap-2 lg:gap-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href.split("?")[0]) &&
                  !item.href.includes("#");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`touch-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-base font-bold transition-all ${
                  active
                    ? "bg-[#00A6A6] text-white shadow-sm"
                    : "text-slate-700 hover:bg-[#00A6A6]/10 hover:text-[#00A6A6]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/oyunlar"
            className="md:hidden touch-btn inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#00A6A6] text-white font-bold text-sm"
          >
            <Gamepad2 className="w-4 h-4" />
            <span>Oyunlar</span>
          </Link>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="touch-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#F7F5EF] hover:bg-[#FFB547]/25 border-2 border-slate-200 text-slate-800 font-bold text-sm sm:text-base transition-colors cursor-pointer"
            title="Tam Ekran Modu"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-5 h-5 text-[#00A6A6]" />
                <span className="hidden sm:inline">Küçült</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-5 h-5 text-[#00A6A6]" />
                <span className="hidden sm:inline">Tam Ekran</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
