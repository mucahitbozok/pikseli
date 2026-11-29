import React, { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export default function OyunlarPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-800">
          Oyun Kataloğu
        </h1>
        <p className="text-slate-600 font-semibold text-base sm:text-lg">
          Sınıf seviyene ve oyun moduna göre seçim yap, hemen oynamaya başla!
        </p>
      </div>

      <Suspense
        fallback={
          <div className="bg-white rounded-3xl p-8 text-center font-bold text-slate-500">
            Oyun kataloğu yükleniyor...
          </div>
        }
      >
        <CatalogExplorer />
      </Suspense>
    </div>
  );
}
