import React from "react";
import { PikseliMascot } from "./PikseliMascot";

interface PikseliLogoProps {
  compact?: boolean;
}

const LETTERS = [
  { char: "P", color: "#00A6A6" },
  { char: "İ", color: "#00A6A6" },
  { char: "K", color: "#FF6B6B" },
  { char: "S", color: "#FFB547" },
  { char: "E", color: "#63C98B" },
  { char: "L", color: "#8067DC" },
  { char: "İ", color: "#8067DC" },
];

export function PikseliLogo({ compact = false }: PikseliLogoProps) {
  return (
    <div className="inline-flex items-center gap-2 select-none">
      <PikseliMascot className={compact ? "w-10 h-10" : "w-12 h-12"} />
      <div className="relative flex items-baseline font-display font-extrabold tracking-tight">
        {LETTERS.map((item, idx) => (
          <span
            key={idx}
            style={{ color: item.color }}
            className={`${
              compact ? "text-2xl" : "text-3xl sm:text-4xl"
            } drop-shadow-[0_2px_0_rgba(15,23,42,0.18)]`}
          >
            {item.char}
          </span>
        ))}
        {/* Piksel kareleri */}
        <span className="ml-1 -mt-3 inline-flex gap-0.5 self-start">
          <span className="w-2 h-2 rounded-[2px] bg-[#00A6A6]" />
          <span className="w-2 h-2 rounded-[2px] bg-[#FFB547] translate-y-1" />
          <span className="w-2 h-2 rounded-[2px] bg-[#8067DC]" />
        </span>
      </div>
    </div>
  );
}
