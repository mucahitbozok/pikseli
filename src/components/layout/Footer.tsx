import React from "react";
import { GraduationCap } from "lucide-react";
import { PikseliLogo } from "@/components/brand/PikseliLogo";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-[#00A6A6]/15 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <PikseliLogo compact />
          <span className="text-slate-600 font-semibold text-sm sm:text-base">
            Eğlenerek öğrenmenin adresi!
          </span>
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#F7F5EF] border border-slate-200 text-slate-700 text-sm font-bold">
          <GraduationCap className="w-5 h-5 text-[#00A6A6]" />
          <span>Öğretmen Bozok destekli eğitim platformu</span>
        </div>
      </div>
    </footer>
  );
}
