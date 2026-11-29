"use client";

import React from "react";

interface PikseliMascotProps {
  className?: string;
  mood?: "happy" | "thinking" | "cheer";
}

export function PikseliMascot({
  className = "w-28 h-28",
  mood = "happy",
}: PikseliMascotProps) {
  return (
    <svg
      viewBox="0 0 160 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Pikseli Maskot"
    >
      {/* Anten */}
      <line x1="80" y1="24" x2="80" y2="12" stroke="#00A6A6" strokeWidth="5" strokeLinecap="round" />
      <circle cx="80" cy="10" r="7" fill="#FFB547" stroke="#E5941A" strokeWidth="2" />

      {/* Sol ve sağ kulak / kulaklık */}
      <rect x="24" y="46" width="14" height="30" rx="7" fill="#FFB547" stroke="#E5941A" strokeWidth="2" />
      <rect x="122" y="46" width="14" height="30" rx="7" fill="#FFB547" stroke="#E5941A" strokeWidth="2" />

      {/* Kafa dış gövde */}
      <rect x="34" y="24" width="92" height="68" rx="28" fill="#FFFFFF" stroke="#00A6A6" strokeWidth="5" />

      {/* Yüz ekranı */}
      <rect x="44" y="34" width="72" height="48" rx="18" fill="#0F172A" />

      {/* Gözler */}
      {mood === "thinking" ? (
        <>
          <circle cx="64" cy="56" r="5" fill="#22D3EE" />
          <path d="M88 56 Q96 50 104 56" stroke="#22D3EE" strokeWidth="4.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M56 56 Q64 46 72 56" stroke="#22D3EE" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M88 56 Q96 46 104 56" stroke="#22D3EE" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}

      {/* Gülümseme */}
      <path d="M68 67 Q80 76 92 67" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" />

      {/* Gövde */}
      <rect x="48" y="96" width="64" height="48" rx="20" fill="#FFFFFF" stroke="#00A6A6" strokeWidth="4.5" />

      {/* Göğüs P Rozeti */}
      <circle cx="80" cy="120" r="14" fill="#FFB547" />
      <text
        x="80"
        y="126"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="18"
        fontWeight="900"
        fontFamily="system-ui, sans-serif"
      >
        P
      </text>

      {/* Kollar */}
      <path
        d={mood === "cheer" ? "M46 104 Q24 82 28 66" : "M46 104 Q28 114 34 128"}
        stroke="#00A6A6"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M114 104 Q136 86 132 68"
        stroke="#00A6A6"
        strokeWidth="10"
        strokeLinecap="round"
      />

      {/* Ayaklar */}
      <rect x="54" y="144" width="18" height="16" rx="8" fill="#FFB547" stroke="#00A6A6" strokeWidth="3" />
      <rect x="88" y="144" width="18" height="16" rx="8" fill="#FFB547" stroke="#00A6A6" strokeWidth="3" />
    </svg>
  );
}
