"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { analyzeResumeForATS } from "@/app/actions/ai";
import { 
  FileSearch, CheckCircle2, AlertTriangle, AlertCircle, 
  Sparkles, Copy, Check, Loader2, ArrowRight, BookOpen
} from "lucide-react";
import confetti from "canvas-confetti";

export const ATSAnalyzerPanel: React.FC = () => {
  const { resumeData, jobDescription, setJobDescription, atsAnalysis, setATSAnalysis, isAnalyzing, setIsAnalyzing } = useResumeStore();
  const [copiedDraftIndex, setCopiedDraftIndex] = useState<number | null>(null);

  // Trigger ATS analysis
  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    setIsAnalyzing(true);
    try {
      const resumeJSON = JSON.stringify(resumeData);
      const result = await analyzeResumeForATS(resumeJSON, jobDescription);
      
      setATSAnalysis(result);
      
      // Celebrate with premium confetti if the score is excellent (e.g. >= 80%)
      if (result.score >= 80) {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#d4af37", "#f3d060", "#ffffff", "#10b981"]
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Copy helper
  const handleCopyDraft = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedDraftIndex(index);
    setTimeout(() => setCopiedDraftIndex(null), 2000);
  };

  // Color mappings based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-400 border-emerald-500/25 bg-emerald-500/5";
    if (score >= 65) return "text-amber-400 border-amber-500/25 bg-amber-500/5";
    return "text-rose-400 border-rose-500/25 bg-rose-500/5";
  };

  const getScoreRingColor = (score: number) => {
    if (score >= 80) return "#10b981"; // emerald
    if (score >= 65) return "#d4af37"; // gold
    return "#f43f5e"; // rose
  };

  return (
    <div className="h-full w-full rounded-2xl glass-panel p-6 shadow-2xl border flex flex-col gap-6 overflow-y-auto max-h-[70vh] md:max-h-[calc(100vh-140px)]">
      
      {/* Target job description inputs */}
      <div className="space-y-3 shrink-0">
        <div>
          <h2 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
            <FileSearch className="h-5 w-5 text-primary text-gold-gradient" />
            <span>ATS Match & Keyword Auditor</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Paste the target Job Description to compare key semantic overlaps and run an automated layout compliance audit.
          </p>
        </div>

        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste Job Description here (e.g. We are looking for a Senior Full Stack Engineer experienced in React, Next.js, Redis, and managing container deployments...)"
          rows={5}
          className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg p-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition leading-relaxed resize-none"
        />

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !jobDescription.trim()}
          className="w-full relative overflow-hidden group flex items-center justify-center gap-2 py-2 px-4 bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 rounded-lg shadow-md transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
              <span>Analyzing Semantic Structure...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4.5 w-4.5 animate-pulse" />
              <span>Run Compatibility Audit</span>
            </>
          )}
        </button>
      </div>

      {/* ANALYSIS OUTPUT */}
      {atsAnalysis && (
        <div className="space-y-6 animate-fadeIn">
          <hr className="border-zinc-900" />

          {/* Compatibility Score Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center bg-slate-950/40 p-4 border border-zinc-900 rounded-xl">
            {/* Score Ring */}
            <div className="flex flex-col items-center justify-center space-y-1">
              <div className="relative h-24 w-24 flex items-center justify-center">
                <svg className="absolute transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="rgba(63, 63, 70, 0.2)"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke={getScoreRingColor(atsAnalysis.score)}
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * atsAnalysis.score) / 100}
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <span className="text-xl font-black text-white">{atsAnalysis.score}%</span>
              </div>
              <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest">Match Score</span>
            </div>

            {/* Score interpretation summary */}
            <div className="sm:col-span-2 space-y-2">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase border ${getScoreColor(atsAnalysis.score)}`}>
                {atsAnalysis.score >= 80 ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    <span>Strong ATS Sync</span>
                  </>
                ) : atsAnalysis.score >= 65 ? (
                  <>
                    <AlertTriangle className="h-3 w-3" />
                    <span>Moderate Sync</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3" />
                    <span>Needs Optimization</span>
                  </>
                )}
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {atsAnalysis.score >= 80 
                  ? "Excellent! Your resume exhibits high semantic match density with the target job details. You are in a highly parseable tier."
                  : atsAnalysis.score >= 65
                  ? "Good baseline! Review and weave in the missing high-priority keywords to boost compatibility closer to the 85%+ threshold."
                  : "Caution. The semantic match density is low. The recruiter's automated keyword search is highly likely to exclude your application. Review AI tailored drafts below."
                }
              </p>
            </div>
          </div>

          {/* Keywords Checklist Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Matched Keywords */}
            <div className="p-4 bg-slate-950/20 border border-zinc-900 rounded-xl space-y-3">
              <h3 className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Matched Keywords ({atsAnalysis.matchedKeywords.length})</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {atsAnalysis.matchedKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 rounded-md"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                    <span>{kw}</span>
                  </span>
                ))}
                {atsAnalysis.matchedKeywords.length === 0 && (
                  <p className="text-xs text-zinc-500 italic">No exact semantic keywords matched yet.</p>
                )}
              </div>
            </div>

            {/* Missing Keywords */}
            <div className="p-4 bg-slate-950/20 border border-zinc-900 rounded-xl space-y-3">
              <h3 className="text-xs font-bold text-zinc-300 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                <span>Missing Priority Keywords ({atsAnalysis.missingKeywords.length})</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {atsAnalysis.missingKeywords.map((kw, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold text-rose-400 bg-rose-500/5 border border-rose-500/20 rounded-md"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                    <span>{kw}</span>
                  </span>
                ))}
                {atsAnalysis.missingKeywords.length === 0 && (
                  <p className="text-xs text-zinc-500 italic">Zero missing keywords! Fantastic!</p>
                )}
              </div>
            </div>
          </div>

          {/* Actionable Recommendations Accordion */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
              <BookOpen className="h-4 w-4 text-primary text-gold-gradient" />
              <span>AI Actionable Recommendations</span>
            </h3>

            <div className="space-y-3">
              {atsAnalysis.recommendations.map((rec, i) => (
                <div key={i} className="p-4 bg-slate-950/40 border border-zinc-900 rounded-xl space-y-3 group hover:border-zinc-800 transition">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-500">
                      Target Section: {rec.section}
                    </span>
                    <button
                      onClick={() => handleCopyDraft(rec.suggestedDraft, i)}
                      className="flex items-center gap-1 px-2.5 py-1 bg-slate-900 border border-zinc-800 hover:border-zinc-700 text-[10px] font-bold text-zinc-300 hover:text-white rounded-md transition cursor-pointer"
                    >
                      {copiedDraftIndex === i ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-500" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-zinc-200">{rec.suggestion}</p>
                    <p className="text-[11px] font-medium text-zinc-400 italic leading-relaxed pl-3 border-l-2 border-amber-500/40 bg-amber-500/2">
                      &ldquo;{rec.suggestedDraft}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Audit List */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-zinc-300 uppercase tracking-wider flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span>Structural Compliance Checklist</span>
            </h3>
            
            <ul className="space-y-2 bg-slate-950/20 p-4 border border-zinc-900 rounded-xl">
              {atsAnalysis.structureAudit.map((item, i) => (
                <li key={i} className="flex gap-2 items-start text-xs text-zinc-300 leading-relaxed">
                  {item.toLowerCase().includes("warning") || item.toLowerCase().includes("avoid") ? (
                    <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  )}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Standard warning placeholder if no analysis */}
      {!atsAnalysis && (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-zinc-800 rounded-xl bg-slate-950/10">
          <FileSearch className="h-10 w-10 text-zinc-600 mb-3 animate-pulse" />
          <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wide">No Active Analysis</h4>
          <p className="text-[11px] text-zinc-500 max-w-xs mt-1.5 leading-relaxed">
            Paste a target Job Description above and click "Run Compatibility Audit" to see keyword scores and actionable suggestions.
          </p>
        </div>
      )}

    </div>
  );
};
