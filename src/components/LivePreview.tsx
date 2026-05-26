"use client";

import React from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Mail, Phone, MapPin, Link as LinkIcon, Github, Linkedin, ExternalLink } from "lucide-react";

export const LivePreview: React.FC = () => {
  const resumeData = useResumeStore((state) => state.resumeData);
  const { personalInfo, summary, workExperience, education, projects, skills, certifications } = resumeData;

  const hasContactInfo = 
    personalInfo.email || 
    personalInfo.phone || 
    personalInfo.location || 
    personalInfo.website || 
    personalInfo.github || 
    personalInfo.linkedin;

  // Clean URL helper
  const cleanUrl = (url: string) => {
    return url.replace(/^(https?:\/\/)?(www\.)?/, "");
  };

  return (
    <div className="w-full overflow-x-auto p-1 rounded-xl">
      {/* 1:1 aspect paper simulation sheet */}
      <div className="paper-sheet mx-auto p-8 sm:p-10 md:p-12 text-[#1e293b] font-sans text-[11px] leading-relaxed select-text shadow-xl border border-zinc-200">
        
        {/* HEADER */}
        <header className="text-center space-y-1.5 pb-4">
          <h2 className="text-xl font-extrabold text-[#0f172a] uppercase tracking-wide">
            {personalInfo.fullName || "Your Name"}
          </h2>
          {personalInfo.professionalTitle && (
            <p className="text-xs font-bold text-amber-600 uppercase tracking-widest">
              {personalInfo.professionalTitle}
            </p>
          )}

          {/* Contact Bar */}
          {hasContactInfo && (
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-zinc-500 pt-1 border-t border-zinc-100 max-w-2xl mx-auto">
              {personalInfo.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="h-2.5 w-2.5 shrink-0" />
                  <span>{personalInfo.phone}</span>
                </span>
              )}
              {personalInfo.email && (
                <span className="flex items-center gap-1">
                  <Mail className="h-2.5 w-2.5 shrink-0" />
                  <span>{personalInfo.email}</span>
                </span>
              )}
              {personalInfo.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5 shrink-0" />
                  <span>{personalInfo.location}</span>
                </span>
              )}
              {personalInfo.website && (
                <span className="flex items-center gap-1">
                  <LinkIcon className="h-2.5 w-2.5 shrink-0" />
                  <span>{cleanUrl(personalInfo.website)}</span>
                </span>
              )}
              {personalInfo.github && (
                <span className="flex items-center gap-1">
                  <Github className="h-2.5 w-2.5 shrink-0" />
                  <span>{cleanUrl(personalInfo.github)}</span>
                </span>
              )}
              {personalInfo.linkedin && (
                <span className="flex items-center gap-1">
                  <Linkedin className="h-2.5 w-2.5 shrink-0" />
                  <span>{cleanUrl(personalInfo.linkedin)}</span>
                </span>
              )}
            </div>
          )}
        </header>

        {/* SUMMARY */}
        {summary && (
          <section className="mt-3">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#0f172a] border-b-1 border-[#0f172a] pb-0.5 mb-1.5">
              Professional Summary
            </h3>
            <p className="text-zinc-700 text-justify leading-relaxed">
              {summary}
            </p>
          </section>
        )}

        {/* WORK EXPERIENCE */}
        {workExperience && workExperience.length > 0 && (
          <section className="mt-4">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#0f172a] border-b-1 border-[#0f172a] pb-0.5 mb-2">
              Work Experience
            </h3>
            <div className="space-y-3">
              {workExperience.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  {/* Job Header */}
                  <div className="flex justify-between items-baseline font-bold text-[#0f172a]">
                    <span>{exp.position || "Position Title"}</span>
                    <span className="text-[10px] font-medium text-zinc-500 whitespace-nowrap ml-4">
                      {exp.startDate} – {exp.endDate || (exp.current ? "Present" : "")}
                    </span>
                  </div>
                  {/* Company/Location */}
                  <div className="flex justify-between items-baseline text-[10px] text-zinc-600 font-medium italic">
                    <span>{exp.company || "Company Name"}</span>
                    <span>{exp.location}</span>
                  </div>
                  {/* Bullet points */}
                  <ul className="list-disc pl-4 space-y-0.5 text-zinc-700 mt-1">
                    {exp.bulletPoints.map((bp, bpIdx) => (
                      <li key={bpIdx} className="pl-0.5 text-justify leading-relaxed">
                        {bp || "Accomplished [X] as measured by [Y], by doing [Z]"}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {projects && projects.length > 0 && (
          <section className="mt-4">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#0f172a] border-b-1 border-[#0f172a] pb-0.5 mb-2">
              Key Projects
            </h3>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  {/* Project Header */}
                  <div className="flex justify-between items-baseline font-bold text-[#0f172a]">
                    <div className="flex items-center gap-1.5">
                      <span>{proj.name || "Project Name"}</span>
                      {proj.role && (
                        <span className="text-[10px] text-zinc-500 font-medium italic">
                          ({proj.role})
                        </span>
                      )}
                    </div>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <span className="text-[9px] font-semibold text-zinc-600 whitespace-nowrap ml-4">
                        [{proj.technologies.join(", ")}]
                      </span>
                    )}
                  </div>
                  {/* Link line if any */}
                  {proj.link && (
                    <div className="text-[9px] text-amber-700 font-medium flex items-center gap-0.5">
                      <LinkIcon className="h-2 w-2 shrink-0" />
                      <a href={proj.link} target="_blank" rel="noreferrer" className="hover:underline">
                        {cleanUrl(proj.link)}
                      </a>
                    </div>
                  )}
                  {/* Project Bullet descriptions */}
                  <ul className="list-disc pl-4 space-y-0.5 text-zinc-700">
                    {proj.description.map((bp, bpIdx) => (
                      <li key={bpIdx} className="pl-0.5 text-justify leading-relaxed">
                        {bp || "Developed a scalable platform..."}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EDUCATION */}
        {education && education.length > 0 && (
          <section className="mt-4">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#0f172a] border-b-1 border-[#0f172a] pb-0.5 mb-2">
              Education
            </h3>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="space-y-0.5">
                  <div className="flex justify-between items-baseline font-bold text-[#0f172a]">
                    <span>
                      {edu.degree}{edu.major ? `, ${edu.major}` : ""}
                    </span>
                    <span className="text-[10px] font-medium text-zinc-500 whitespace-nowrap ml-4">
                      {edu.startDate} – {edu.endDate}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline text-[10px] text-zinc-600 font-medium">
                    <span>{edu.institution}{edu.location ? `, ${edu.location}` : ""}</span>
                    {edu.gpa && (
                      <span className="font-semibold text-zinc-700">GPA: {edu.gpa}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SKILLS */}
        {skills && skills.length > 0 && (
          <section className="mt-4">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#0f172a] border-b-1 border-[#0f172a] pb-0.5 mb-1.5">
              Technical Skills
            </h3>
            <div className="space-y-1">
              {skills.map((sk) => (
                <div key={sk.id} className="text-zinc-700">
                  <strong className="text-[#0f172a] font-bold">{sk.category || "Skills Category"}:</strong>{" "}
                  <span>{sk.skills.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CERTIFICATIONS */}
        {certifications && certifications.length > 0 && (
          <section className="mt-4">
            <h3 className="text-[10px] font-extrabold uppercase tracking-wider text-[#0f172a] border-b-1 border-[#0f172a] pb-0.5 mb-1.5">
              Certifications & Awards
            </h3>
            <div className="space-y-1">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between items-baseline">
                  <div className="text-zinc-700">
                    <strong className="text-[#0f172a] font-bold">{cert.name}</strong>
                    {cert.issuer && <span className="text-zinc-500 font-medium"> – {cert.issuer}</span>}
                  </div>
                  <span className="text-[10px] font-medium text-zinc-500 whitespace-nowrap ml-4">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
