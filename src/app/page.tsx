"use client";

import React, { useState, useEffect } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Header } from "@/components/Header";
import { ResumeWizard } from "@/components/ResumeWizard";
import { LivePreview } from "@/components/LivePreview";
import { ATSAnalyzerPanel } from "@/components/ATSAnalyzerPanel";
import { FileText, FileSearch, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [activeRightTab, setActiveRightTab] = useState<"preview" | "ats">("preview");
  const [isExporting, setIsExporting] = useState(false);
  
  const resumeData = useResumeStore((state) => state.resumeData);
  const atsAnalysis = useResumeStore((state) => state.atsAnalysis);

  // Prevent SSR hydration mismatches by ensuring client-only mount rendering
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Dynamically import @react-pdf/renderer on click to optimize initial bundle sizes
      const { pdf } = await import("@react-pdf/renderer");
      const { ResumePDF } = await import("@/components/ResumePDF");
      
      const blob = await pdf(<ResumePDF data={resumeData} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${resumeData.personalInfo.fullName.replace(/\s+/g, "_")}_ATS_Resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Celebrate success!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.75 },
        colors: ["#d4af37", "#f3d060", "#ffffff"]
      });
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Failed to export PDF. Please verify your details.");
    } finally {
      setIsExporting(false);
    }
  };

  if (!mounted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center animate-spin">
            <Sparkles className="h-5 w-5 text-slate-950" />
          </div>
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest animate-pulse">
            Loading Premium Workspace...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#05070c] bg-grid-pattern relative">
      
      {/* Background radial accent glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-600/2 rounded-full blur-[140px] pointer-events-none" />

      {/* Header Bar */}
      <Header onExport={handleExport} isExporting={isExporting} />

      {/* Main Workspace split panel */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 flex flex-col lg:flex-row gap-6 items-stretch overflow-hidden">
        
        {/* LEFT COLUMN: Resume Wizard forms */}
        <section className="w-full lg:w-[48%] xl:w-[50%] shrink-0">
          <ResumeWizard />
        </section>

        {/* RIGHT COLUMN: Real-time preview and Analyzer workspace */}
        <section className="flex-1 flex flex-col gap-4 min-w-0">
          
          {/* Tab Selector controls */}
          <div className="w-full bg-slate-950/70 border border-zinc-900 rounded-xl p-1 flex items-center justify-between shrink-0 glass-panel">
            <div className="flex items-center gap-1.5 w-full">
              
              {/* Live Preview Button */}
              <button
                onClick={() => setActiveRightTab("preview")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition duration-200 cursor-pointer ${
                  activeRightTab === "preview"
                    ? "bg-slate-900 border border-zinc-800 text-amber-400"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Live Preview Canvas</span>
              </button>

              {/* ATS Keyword Optimizer Button */}
              <button
                onClick={() => setActiveRightTab("ats")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition duration-200 cursor-pointer relative ${
                  activeRightTab === "ats"
                    ? "bg-slate-900 border border-zinc-800 text-amber-400"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <FileSearch className="h-4 w-4" />
                <span>ATS Match Auditor</span>
                
                {/* Floating pill indicators for active score matches */}
                {atsAnalysis !== null && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-7 items-center justify-center rounded-full bg-amber-500 text-[8px] font-black text-slate-950 shadow-md">
                    {atsAnalysis.score}%
                  </span>
                )}
              </button>

            </div>
          </div>

          {/* Active Tab rendering panels */}
          <div className="flex-1 min-h-0 bg-slate-950/20 rounded-2xl">
            {activeRightTab === "preview" ? (
              <div className="p-2 overflow-y-auto max-h-[70vh] md:max-h-[calc(100vh-200px)]">
                <LivePreview />
              </div>
            ) : (
              <ATSAnalyzerPanel />
            )}
          </div>
          
        </section>

      </main>
    </div>
  );
}
