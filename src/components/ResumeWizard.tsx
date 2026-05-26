"use client";

import React, { useState } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { refineBulletPoint } from "@/app/actions/ai";
import { 
  User, FileText, Briefcase, GraduationCap, FolderGit2, Cpu, Award, 
  Plus, Trash2, Sparkles, Check, Loader2, ArrowRight, ExternalLink
} from "lucide-react";

export const ResumeWizard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("personal");
  const [refineLoading, setRefineLoading] = useState<Record<string, boolean>>({});

  // Get state and actions from store
  const {
    resumeData,
    updatePersonalInfo,
    updateSummary,
    addWorkExperience,
    updateWorkExperience,
    deleteWorkExperience,
    addExperienceBullet,
    updateExperienceBullet,
    deleteExperienceBullet,
    addEducation,
    updateEducation,
    deleteEducation,
    addProject,
    updateProject,
    deleteProject,
    addProjectBullet,
    updateProjectBullet,
    deleteProjectBullet,
    addSkillCategory,
    updateSkillCategory,
    deleteSkillCategory,
    addSkillToCategory,
    removeSkillFromCategory,
    addCertification,
    updateCertification,
    deleteCertification
  } = useResumeStore();

  const { personalInfo, summary, workExperience, education, projects, skills, certifications } = resumeData;

  // Tabs structure
  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "summary", label: "Summary", icon: FileText },
    { id: "experience", label: "Work Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "certifications", label: "Certifications", icon: Award },
  ];

  // AI Refine trigger
  const handleAIRefine = async (
    key: string,
    currentText: string,
    context: string,
    updateFn: (refined: string) => void
  ) => {
    if (!currentText.trim()) return;
    setRefineLoading(prev => ({ ...prev, [key]: true }));
    try {
      const refined = await refineBulletPoint(currentText, context);
      if (refined) {
        updateFn(refined);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setRefineLoading(prev => ({ ...prev, [key]: false }));
    }
  };

  // Skill input temp state
  const [newSkillText, setNewSkillText] = useState<Record<string, string>>({});

  return (
    <div className="flex flex-col md:flex-row h-full w-full rounded-2xl glass-panel overflow-hidden shadow-2xl border">
      {/* Navigation tabs */}
      <div className="w-full md:w-56 bg-slate-950/80 border-b md:border-b-0 md:border-r border-zinc-900 flex md:flex-col py-3 md:py-6 overflow-x-auto md:overflow-y-auto shrink-0 md:space-y-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-2.5 mx-2 text-xs font-semibold rounded-lg transition duration-200 cursor-pointer whitespace-nowrap md:whitespace-normal shrink-0 ${
                isActive
                  ? "bg-gradient-to-r from-amber-500/10 to-amber-600/5 text-amber-400 border-l-2 border-primary"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-slate-900/60"
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? "text-primary text-gold-gradient" : "text-zinc-500"}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Forms Area */}
      <div className="flex-1 p-6 overflow-y-auto max-h-[70vh] md:max-h-[calc(100vh-140px)] bg-slate-950/40">
        
        {/* PERSONAL INFO */}
        {activeTab === "personal" && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-base font-bold text-white tracking-wide">Personal Details</h2>
              <p className="text-xs text-zinc-400 mt-1">Provide your contact info. ATS parsers look for this first at the very top.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
                  placeholder="e.g. Yashwanth Siddu"
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Professional Title</label>
                <input
                  type="text"
                  value={personalInfo.professionalTitle}
                  onChange={(e) => updatePersonalInfo({ professionalTitle: e.target.value })}
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={personalInfo.email}
                  onChange={(e) => updatePersonalInfo({ email: e.target.value })}
                  placeholder="yashwanth@example.com"
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                <input
                  type="text"
                  value={personalInfo.phone}
                  onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
                  placeholder="+1 (555) 019-2834"
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Location</label>
                <input
                  type="text"
                  value={personalInfo.location}
                  onChange={(e) => updatePersonalInfo({ location: e.target.value })}
                  placeholder="e.g. San Francisco, CA"
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">Portfolio / Website</label>
                <input
                  type="text"
                  value={personalInfo.website}
                  onChange={(e) => updatePersonalInfo({ website: e.target.value })}
                  placeholder="https://yashwanth.dev"
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">LinkedIn Profile</label>
                <input
                  type="text"
                  value={personalInfo.linkedin}
                  onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5">GitHub Username</label>
                <input
                  type="text"
                  value={personalInfo.github}
                  onChange={(e) => updatePersonalInfo({ github: e.target.value })}
                  placeholder="https://github.com/..."
                  className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                />
              </div>
            </div>
          </div>
        )}

        {/* SUMMARY */}
        {activeTab === "summary" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Professional Summary</h2>
                <p className="text-xs text-zinc-400 mt-1">Write a high-impact overview of your core competency and technical strength.</p>
              </div>
              
              <button
                onClick={() => handleAIRefine(
                  "summary", 
                  summary, 
                  personalInfo.professionalTitle, 
                  updateSummary
                )}
                disabled={refineLoading["summary"] || !summary.trim()}
                className="flex items-center gap-1 px-3 py-1.5 bg-slate-900 border border-amber-500/30 hover:border-amber-400 text-[10px] font-extrabold uppercase text-amber-400 hover:text-amber-300 rounded-lg transition duration-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {refineLoading["summary"] ? (
                  <>
                    <Loader2 className="h-3 w-3 animate-spin" />
                    <span>Optimizing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3 w-3 animate-pulse text-primary" />
                    <span>AI Refine (XYZ)</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative">
              <textarea
                value={summary}
                onChange={(e) => updateSummary(e.target.value)}
                placeholder="Results-driven Senior Engineer with 6+ years of expertise..."
                rows={6}
                className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg p-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
              />
              <div className="absolute bottom-2 right-2 text-[10px] text-zinc-500">
                {summary.length} characters
              </div>
            </div>
          </div>
        )}

        {/* WORK EXPERIENCE */}
        {activeTab === "experience" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Professional Experience</h2>
                <p className="text-xs text-zinc-400 mt-1">List your job roles. Focus on measurable achievements, not just chores.</p>
              </div>
              <button
                onClick={addWorkExperience}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition duration-250 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Position</span>
              </button>
            </div>

            <div className="space-y-6">
              {workExperience.map((exp, expIdx) => (
                <div key={exp.id} className="p-4 bg-slate-950/60 border border-zinc-900 rounded-xl relative space-y-4">
                  <button
                    onClick={() => deleteWorkExperience(exp.id)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-rose-400 p-1 hover:bg-slate-900 rounded transition duration-200 cursor-pointer"
                    title="Remove experience"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <h3 className="text-xs font-bold text-amber-500">Position #{expIdx + 1}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Company / Organization</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateWorkExperience(exp.id, { company: e.target.value })}
                        placeholder="Google Cloud"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Position / Job Title</label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateWorkExperience(exp.id, { position: e.target.value })}
                        placeholder="Senior Software Engineer"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Location</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => updateWorkExperience(exp.id, { location: e.target.value })}
                        placeholder="Sunnyvale, CA"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Start Date</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => updateWorkExperience(exp.id, { startDate: e.target.value })}
                          placeholder="Jun 2022"
                          className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">End Date</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          disabled={exp.current}
                          onChange={(e) => updateWorkExperience(exp.id, { endDate: e.target.value })}
                          placeholder="Present"
                          className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition disabled:opacity-40"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 py-1">
                    <input
                      type="checkbox"
                      id={`current-${exp.id}`}
                      checked={exp.current}
                      onChange={(e) => updateWorkExperience(exp.id, { current: e.target.checked, endDate: e.target.checked ? "Present" : "" })}
                      className="rounded bg-slate-900 border-zinc-800 text-amber-500 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5"
                    />
                    <label htmlFor={`current-${exp.id}`} className="text-[11px] font-semibold text-zinc-300 select-none">I currently work here</label>
                  </div>

                  {/* Bullet Points */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-[10px] font-extrabold text-zinc-400 uppercase tracking-wider">Accomplishments (Google XYZ Formula)</label>
                      <button
                        onClick={() => addExperienceBullet(exp.id)}
                        className="flex items-center gap-1 text-[10px] font-bold text-amber-500 hover:text-amber-400 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add Bullet</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {exp.bulletPoints.map((bp, bpIdx) => {
                        const loaderKey = `${exp.id}-${bpIdx}`;
                        return (
                          <div key={bpIdx} className="flex gap-2 items-start group">
                            <textarea
                              value={bp}
                              onChange={(e) => updateExperienceBullet(exp.id, bpIdx, e.target.value)}
                              placeholder="Led architectural migration of legacy dashboard, boosting load speeds by 40%..."
                              rows={2}
                              className="flex-1 bg-slate-900/50 border border-zinc-850 focus:border-amber-500/30 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:ring-0 transition"
                            />
                            
                            <div className="flex flex-col gap-1.5">
                              {/* AI Refine Bullet Button */}
                              <button
                                onClick={() => handleAIRefine(
                                  loaderKey, 
                                  bp, 
                                  exp.position, 
                                  (refined) => updateExperienceBullet(exp.id, bpIdx, refined)
                                )}
                                disabled={refineLoading[loaderKey] || !bp.trim()}
                                className="p-1.5 bg-slate-900 border border-amber-500/20 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 rounded transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                title="Refine this bullet point using AI XYZ formula"
                              >
                                {refineLoading[loaderKey] ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                  <Sparkles className="h-3 w-3" />
                                )}
                              </button>

                              {/* Remove Bullet */}
                              <button
                                onClick={() => deleteExperienceBullet(exp.id, bpIdx)}
                                className="p-1.5 bg-slate-900/50 border border-zinc-800 hover:border-rose-900/40 text-zinc-500 hover:text-rose-400 rounded transition cursor-pointer"
                                title="Remove bullet point"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION */}
        {activeTab === "education" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Education Details</h2>
                <p className="text-xs text-zinc-400 mt-1">List your academic qualifications. Keep them clear and direct.</p>
              </div>
              <button
                onClick={addEducation}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition duration-250 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Education</span>
              </button>
            </div>

            <div className="space-y-6">
              {education.map((edu, eduIdx) => (
                <div key={edu.id} className="p-4 bg-slate-950/60 border border-zinc-900 rounded-xl relative space-y-4">
                  <button
                    onClick={() => deleteEducation(edu.id)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-rose-400 p-1 hover:bg-slate-900 rounded transition duration-200 cursor-pointer"
                    title="Remove education"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <h3 className="text-xs font-bold text-amber-500">Degree #{eduIdx + 1}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Institution Name</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                        placeholder="Stanford University"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Degree Type</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                        placeholder="Master of Science"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Field of Study / Major</label>
                      <input
                        type="text"
                        value={edu.major}
                        onChange={(e) => updateEducation(edu.id, { major: e.target.value })}
                        placeholder="Computer Science"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Location</label>
                      <input
                        type="text"
                        value={edu.location}
                        onChange={(e) => updateEducation(edu.id, { location: e.target.value })}
                        placeholder="Stanford, CA"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Start Date / Year</label>
                        <input
                          type="text"
                          value={edu.startDate}
                          onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                          placeholder="Sep 2018"
                          className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">End Date / Year</label>
                        <input
                          type="text"
                          value={edu.endDate}
                          onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                          placeholder="Dec 2019"
                          className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">GPA / Honors (Optional)</label>
                      <input
                        type="text"
                        value={edu.gpa}
                        onChange={(e) => updateEducation(edu.id, { gpa: e.target.value })}
                        placeholder="3.92 / 4.00"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {activeTab === "projects" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Technical Projects</h2>
                <p className="text-xs text-zinc-400 mt-1">Detail high-impact personal or open-source achievements that demonstrate your technical capacity.</p>
              </div>
              <button
                onClick={addProject}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition duration-250 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="space-y-6">
              {projects.map((proj, projIdx) => (
                <div key={proj.id} className="p-4 bg-slate-950/60 border border-zinc-900 rounded-xl relative space-y-4">
                  <button
                    onClick={() => deleteProject(proj.id)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-rose-400 p-1 hover:bg-slate-900 rounded transition duration-200 cursor-pointer"
                    title="Remove project"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <h3 className="text-xs font-bold text-amber-500">Project #{projIdx + 1}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Project Name</label>
                      <input
                        type="text"
                        value={proj.name}
                        onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                        placeholder="e.g. AuraCommerce Engine"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Your Role</label>
                      <input
                        type="text"
                        value={proj.role}
                        onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                        placeholder="e.g. Creator / Lead Developer"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Project Url / Link</label>
                      <input
                        type="text"
                        value={proj.link}
                        onChange={(e) => updateProject(proj.id, { link: e.target.value })}
                        placeholder="https://github.com/..."
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Technologies Used (comma separated)</label>
                      <input
                        type="text"
                        value={proj.technologies.join(", ")}
                        onChange={(e) => updateProject(proj.id, { technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })}
                        placeholder="Next.js, TypeScript, Redis"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>
                  </div>

                  {/* Bullet description points */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <label className="block text-[10px] font-extrabold text-zinc-400 uppercase tracking-wider">Project Description / Accomplishments</label>
                      <button
                        onClick={() => addProjectBullet(proj.id)}
                        className="flex items-center gap-1 text-[10px] font-bold text-amber-500 hover:text-amber-400 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add Bullet</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {proj.description.map((bp, bpIdx) => {
                        const loaderKey = `${proj.id}-${bpIdx}`;
                        return (
                          <div key={bpIdx} className="flex gap-2 items-start group">
                            <textarea
                              value={bp}
                              onChange={(e) => updateProjectBullet(proj.id, bpIdx, e.target.value)}
                              placeholder="Developed open-source engine rendering 12k requests per minute..."
                              rows={2}
                              className="flex-1 bg-slate-900/50 border border-zinc-850 focus:border-amber-500/30 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:ring-0 transition"
                            />
                            
                            <div className="flex flex-col gap-1.5">
                              {/* AI Refine Project Bullet */}
                              <button
                                onClick={() => handleAIRefine(
                                  loaderKey, 
                                  bp, 
                                  proj.role || "Lead Creator", 
                                  (refined) => updateProjectBullet(proj.id, bpIdx, refined)
                                )}
                                disabled={refineLoading[loaderKey] || !bp.trim()}
                                className="p-1.5 bg-slate-900 border border-amber-500/20 hover:border-amber-500/50 text-amber-400 hover:text-amber-300 rounded transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                title="Refine bullet point using AI XYZ formula"
                              >
                                {refineLoading[loaderKey] ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                  <Sparkles className="h-3 w-3" />
                                )}
                              </button>

                              {/* Remove Bullet */}
                              <button
                                onClick={() => deleteProjectBullet(proj.id, bpIdx)}
                                className="p-1.5 bg-slate-900/50 border border-zinc-800 hover:border-rose-900/40 text-zinc-500 hover:text-rose-400 rounded transition cursor-pointer"
                                title="Remove bullet point"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Technical Skills</h2>
                <p className="text-xs text-zinc-400 mt-1">Group your tools and capabilities. A structured list parses best in an ATS scanner.</p>
              </div>
              <button
                onClick={addSkillCategory}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition duration-250 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="space-y-6">
              {skills.map((sk) => (
                <div key={sk.id} className="p-4 bg-slate-950/60 border border-zinc-900 rounded-xl relative space-y-4">
                  <button
                    onClick={() => deleteSkillCategory(sk.id)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-rose-400 p-1 hover:bg-slate-900 rounded transition duration-200 cursor-pointer"
                    title="Remove Category"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <div className="max-w-xs">
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Category Name</label>
                    <input
                      type="text"
                      value={sk.category}
                      onChange={(e) => updateSkillCategory(sk.id, e.target.value)}
                      placeholder="e.g. Languages, Databases"
                      className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1"
                    />
                  </div>

                  {/* Skills tags and input */}
                  <div className="space-y-3">
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Skills Tags</label>
                    
                    {/* Active skill tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {sk.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 bg-slate-905 border border-zinc-800 hover:border-amber-500/30 rounded-md shadow-inner transition select-none group"
                        >
                          <span>{skill}</span>
                          <button
                            onClick={() => removeSkillFromCategory(sk.id, sIdx)}
                            className="text-zinc-500 hover:text-rose-400 ml-0.5 cursor-pointer"
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                      {sk.skills.length === 0 && (
                        <span className="text-[11px] text-zinc-500 italic">No skills added yet in this category.</span>
                      )}
                    </div>

                    {/* Skill insertion */}
                    <div className="flex max-w-xs gap-2">
                      <input
                        type="text"
                        value={newSkillText[sk.id] || ""}
                        onChange={(e) => setNewSkillText(prev => ({ ...prev, [sk.id]: e.target.value }))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addSkillToCategory(sk.id, newSkillText[sk.id]);
                            setNewSkillText(prev => ({ ...prev, [sk.id]: "" }));
                          }
                        }}
                        placeholder="Add skill (e.g. React) and press Enter"
                        className="flex-1 bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          addSkillToCategory(sk.id, newSkillText[sk.id]);
                          setNewSkillText(prev => ({ ...prev, [sk.id]: "" }));
                        }}
                        className="px-3 py-1.5 bg-slate-900 border border-zinc-800 hover:border-zinc-700 text-xs font-bold text-zinc-300 hover:text-white rounded-lg transition cursor-pointer"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CERTIFICATIONS */}
        {activeTab === "certifications" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-white tracking-wide">Certifications & Awards</h2>
                <p className="text-xs text-zinc-400 mt-1">List industry qualifications. Great for technical keywords.</p>
              </div>
              <button
                onClick={addCertification}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition duration-250 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Certification</span>
              </button>
            </div>

            <div className="space-y-6">
              {certifications && certifications.map((cert, certIdx) => (
                <div key={cert.id} className="p-4 bg-slate-950/60 border border-zinc-900 rounded-xl relative space-y-4">
                  <button
                    onClick={() => deleteCertification(cert.id)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-rose-400 p-1 hover:bg-slate-900 rounded transition duration-200 cursor-pointer"
                    title="Remove certification"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <h3 className="text-xs font-bold text-amber-500">Qualification #{certIdx + 1}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Certification / Award Name</label>
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                        placeholder="AWS Certified Solutions Architect"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Issuer / Organisation</label>
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                        placeholder="Amazon Web Services"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Date Issued / Year</label>
                      <input
                        type="text"
                        value={cert.date}
                        onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                        placeholder="Mar 2024"
                        className="w-full bg-slate-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition"
                      />
                    </div>
                  </div>
                </div>
              ))}
              {(!certifications || certifications.length === 0) && (
                <div className="p-8 text-center bg-slate-950/20 border border-dashed border-zinc-800 rounded-xl">
                  <p className="text-xs text-zinc-500 italic">No certifications added yet. Add some to increase technical keyword weight!</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
