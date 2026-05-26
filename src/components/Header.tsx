"use client";

import React from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Sparkles, RotateCcw, FileDown } from "lucide-react";

interface HeaderProps {
  onExport: () => void;
  isExporting: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onExport, isExporting }) => {
  const resetToMock = useResumeStore((state) => state.resetToMock);
  const atsAnalysis = useResumeStore((state) => state.atsAnalysis);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
      {/* Brand Logo */}
      <div className="flex items-center gap-2.5">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 animate-pulse">
          <Sparkles className="h-5.5 w-5.5 text-slate-950 font-bold" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
            Aura<span className="text-primary font-extrabold text-gold-gradient">Resume</span>
          </h1>
          <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">
            AI-Powered ATS Optimizer
          </p>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-3">
        {/* Real-time score indicator inside header if active */}
        {atsAnalysis !== null && (
          <div className="hidden sm:flex items-center gap-2 bg-slate-900/80 border border-amber-500/30 px-3 py-1.5 rounded-lg shadow-inner">
            <span className="text-[10px] uppercase font-bold text-zinc-400">ATS Match:</span>
            <span
              className={`text-sm font-extrabold ${
                atsAnalysis.score >= 80
                  ? "text-emerald-400"
                  : atsAnalysis.score >= 65
                  ? "text-amber-400"
                  : "text-rose-400"
              }`}
            >
              {atsAnalysis.score}%
            </span>
          </div>
        )}

        {/* Reset Button */}
        <button
          onClick={resetToMock}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-zinc-300 hover:text-white bg-slate-900/50 hover:bg-slate-800/80 border border-zinc-800 hover:border-zinc-700 rounded-lg transition duration-250 cursor-pointer"
          title="Restore sample resume details"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Sample</span>
        </button>

        {/* Export PDF Button */}
        <button
          onClick={onExport}
          disabled={isExporting}
          className="relative overflow-hidden group flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 rounded-lg transition duration-300 shadow-md shadow-amber-500/20 active:scale-95 disabled:opacity-50 cursor-pointer hover:scale-102"
        >
          <FileDown className="h-4 w-4" />
          <span>{isExporting ? "Compiling PDF..." : "Export ATS PDF"}</span>
          <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
        </button>
      </div>
    </header>
  );
};
