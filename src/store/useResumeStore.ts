import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { ResumeData, PersonalInfo, WorkExperience, Education, Project, SkillCategory, Certificate, ATSAnalysisResult } from "@/types/resume";

// Unique ID helper
const generateId = () => Math.random().toString(36).substring(2, 9);

interface ResumeState {
  resumeData: ResumeData;
  jobDescription: string;
  atsAnalysis: ATSAnalysisResult | null;
  isAnalyzing: boolean;

  // Actions
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  
  // Work Experience Actions
  addWorkExperience: () => void;
  updateWorkExperience: (id: string, experience: Partial<WorkExperience>) => void;
  deleteWorkExperience: (id: string) => void;
  addExperienceBullet: (expId: string) => void;
  updateExperienceBullet: (expId: string, index: number, value: string) => void;
  deleteExperienceBullet: (expId: string, index: number) => void;

  // Education Actions
  addEducation: () => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  deleteEducation: (id: string) => void;

  // Project Actions
  addProject: () => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addProjectBullet: (projId: string) => void;
  updateProjectBullet: (projId: string, index: number, value: string) => void;
  deleteProjectBullet: (projId: string, index: number) => void;

  // Skills Actions
  addSkillCategory: () => void;
  updateSkillCategory: (id: string, name: string) => void;
  deleteSkillCategory: (id: string) => void;
  addSkillToCategory: (categoryId: string, skill: string) => void;
  removeSkillFromCategory: (categoryId: string, index: number) => void;

  // Certification Actions
  addCertification: () => void;
  updateCertification: (id: string, cert: Partial<Certificate>) => void;
  deleteCertification: (id: string) => void;

  // General Actions
  setJobDescription: (desc: string) => void;
  setATSAnalysis: (analysis: ATSAnalysisResult | null) => void;
  setIsAnalyzing: (loading: boolean) => void;
  resetToMock: () => void;
}

const mockResume: ResumeData = {
  personalInfo: {
    fullName: "Yashwanth Siddu",
    professionalTitle: "Senior Full Stack Engineer",
    email: "yashwanth.siddu@gmail.com",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA",
    website: "https://yashwanth.dev",
    linkedin: "https://linkedin.com/in/yashwanth-siddu",
    github: "https://github.com/yashwanthsiddu",
  },
  summary: "Innovative and results-driven Senior Full Stack Engineer with 6+ years of experience designing, building, and deploying scalable web applications. Expert in React/Next.js, Node.js, and cloud architectures, with a proven track record of optimizing backend APIs and spearheading modern frontend migrations.",
  workExperience: [
    {
      id: "exp-1",
      company: "Google Cloud",
      position: "Senior Software Engineer",
      location: "Sunnyvale, CA",
      startDate: "Jun 2022",
      endDate: "Present",
      current: true,
      bulletPoints: [
        "Led architectural migration of legacy dashboard to Next.js App Router, boosting page load speeds by 40% and increasing user interaction rates.",
        "Designed and shipped modular distributed state caching service using Redis, reducing database querying costs by $12,000 annually.",
        "Mentored 4 junior engineers and introduced automated end-to-end regression tests, decreasing release-cycle bugs by 25%."
      ]
    },
    {
      id: "exp-2",
      company: "Stripe",
      position: "Software Engineer II",
      location: "San Francisco, CA",
      startDate: "Jan 2020",
      endDate: "May 2022",
      current: false,
      bulletPoints: [
        "Refactored complex payment checkout forms using modern Radix UI primitives, elevating conversions by 4.2% across mobile web profiles.",
        "Engineered and automated real-time transaction reconciliation microservices handling $3M+ in daily throughput with 99.999% uptime."
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "Stanford University",
      degree: "Master of Science",
      major: "Computer Science",
      location: "Stanford, CA",
      startDate: "Sep 2018",
      endDate: "Dec 2019",
      gpa: "3.92"
    }
  ],
  projects: [
    {
      id: "proj-1",
      name: "AuraCommerce Engine",
      role: "Lead Architect",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Redis"],
      link: "https://github.com/yashwanth/auracommerce",
      description: [
        "Developed an open-source high-throughput e-commerce core capable of rendering 12,000 requests per minute with serverless Edge handlers.",
        "Implemented secure Stripe elements integration with automatic retry protocols, achieving a 99.8% transactional success rate."
      ]
    }
  ],
  skills: [
    {
      id: "sk-1",
      category: "Languages",
      skills: ["TypeScript", "JavaScript", "Go", "Python", "SQL"]
    },
    {
      id: "sk-2",
      category: "Frameworks & Libs",
      skills: ["Next.js", "React", "Node.js", "Express", "Tailwind CSS", "Zustand"]
    },
    {
      id: "sk-3",
      category: "Tools & Cloud",
      skills: ["Docker", "AWS", "Google Cloud", "Git", "Redis", "PostgreSQL"]
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Solutions Architect - Professional",
      issuer: "Amazon Web Services",
      date: "Mar 2024"
    }
  ]
};

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      resumeData: mockResume,
      jobDescription: "",
      atsAnalysis: null,
      isAnalyzing: false,

      updatePersonalInfo: (info) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            personalInfo: { ...state.resumeData.personalInfo, ...info },
          },
        })),

      updateSummary: (summary) =>
        set((state) => ({
          resumeData: { ...state.resumeData, summary },
        })),

      // Experience actions
      addWorkExperience: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: [
              ...state.resumeData.workExperience,
              {
                id: `exp-${generateId()}`,
                company: "",
                position: "",
                location: "",
                startDate: "",
                endDate: "",
                current: false,
                bulletPoints: ["Accomplished [X] as measured by [Y], by doing [Z]"],
              },
            ],
          },
        })),

      updateWorkExperience: (id, experience) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.map((exp) =>
              exp.id === id ? { ...exp, ...experience } : exp
            ),
          },
        })),

      deleteWorkExperience: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.filter((exp) => exp.id !== id),
          },
        })),

      addExperienceBullet: (expId) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.map((exp) =>
              exp.id === expId
                ? { ...exp, bulletPoints: [...exp.bulletPoints, ""] }
                : exp
            ),
          },
        })),

      updateExperienceBullet: (expId, index, value) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.map((exp) => {
              if (exp.id === expId) {
                const newBullets = [...exp.bulletPoints];
                newBullets[index] = value;
                return { ...exp, bulletPoints: newBullets };
              }
              return exp;
            }),
          },
        })),

      deleteExperienceBullet: (expId, index) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            workExperience: state.resumeData.workExperience.map((exp) => {
              if (exp.id === expId) {
                const newBullets = exp.bulletPoints.filter((_, idx) => idx !== index);
                return { ...exp, bulletPoints: newBullets.length > 0 ? newBullets : [""] };
              }
              return exp;
            }),
          },
        })),

      // Education actions
      addEducation: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: [
              ...state.resumeData.education,
              {
                id: `edu-${generateId()}`,
                institution: "",
                degree: "",
                major: "",
                location: "",
                startDate: "",
                endDate: "",
                gpa: "",
              },
            ],
          },
        })),

      updateEducation: (id, education) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.map((edu) =>
              edu.id === id ? { ...edu, ...education } : edu
            ),
          },
        })),

      deleteEducation: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            education: state.resumeData.education.filter((edu) => edu.id !== id),
          },
        })),

      // Project actions
      addProject: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: [
              ...state.resumeData.projects,
              {
                id: `proj-${generateId()}`,
                name: "",
                role: "",
                technologies: [],
                link: "",
                description: [""],
              },
            ],
          },
        })),

      updateProject: (id, project) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((proj) =>
              proj.id === id ? { ...proj, ...project } : proj
            ),
          },
        })),

      deleteProject: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.filter((proj) => proj.id !== id),
          },
        })),

      addProjectBullet: (projId) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((proj) =>
              proj.id === projId
                ? { ...proj, description: [...proj.description, ""] }
                : proj
            ),
          },
        })),

      updateProjectBullet: (projId, index, value) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((proj) => {
              if (proj.id === projId) {
                const newBullets = [...proj.description];
                newBullets[index] = value;
                return { ...proj, description: newBullets };
              }
              return proj;
            }),
          },
        })),

      deleteProjectBullet: (projId, index) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            projects: state.resumeData.projects.map((proj) => {
              if (proj.id === projId) {
                const newBullets = proj.description.filter((_, idx) => idx !== index);
                return { ...proj, description: newBullets.length > 0 ? newBullets : [""] };
              }
              return proj;
            }),
          },
        })),

      // Skills actions
      addSkillCategory: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: [
              ...state.resumeData.skills,
              {
                id: `sk-${generateId()}`,
                category: "",
                skills: [],
              },
            ],
          },
        })),

      updateSkillCategory: (id, name) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((sk) =>
              sk.id === id ? { ...sk, category: name } : sk
            ),
          },
        })),

      deleteSkillCategory: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.filter((sk) => sk.id !== id),
          },
        })),

      addSkillToCategory: (categoryId, skill) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((sk) => {
              if (sk.id === categoryId) {
                const normalizedSkill = skill.trim();
                if (!normalizedSkill || sk.skills.includes(normalizedSkill)) return sk;
                return { ...sk, skills: [...sk.skills, normalizedSkill] };
              }
              return sk;
            }),
          },
        })),

      removeSkillFromCategory: (categoryId, index) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            skills: state.resumeData.skills.map((sk) => {
              if (sk.id === categoryId) {
                return { ...sk, skills: sk.skills.filter((_, idx) => idx !== index) };
              }
              return sk;
            }),
          },
        })),

      // Certification actions
      addCertification: () =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: [
              ...state.resumeData.certifications,
              {
                id: `cert-${generateId()}`,
                name: "",
                issuer: "",
                date: "",
              },
            ],
          },
        })),

      updateCertification: (id, cert) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.map((c) =>
              c.id === id ? { ...c, ...cert } : c
            ),
          },
        })),

      deleteCertification: (id) =>
        set((state) => ({
          resumeData: {
            ...state.resumeData,
            certifications: state.resumeData.certifications.filter((c) => c.id !== id),
          },
        })),

      // General actions
      setJobDescription: (jobDescription) => set({ jobDescription }),
      setATSAnalysis: (atsAnalysis) => set({ atsAnalysis }),
      setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
      resetToMock: () => set({ resumeData: mockResume, atsAnalysis: null, jobDescription: "" }),
    }),
    {
      name: "aura-resume-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
