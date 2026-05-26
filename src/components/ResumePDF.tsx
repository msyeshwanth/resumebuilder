import React from "react";
import { Document, Page, Text, View, StyleSheet, Font } from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";

// Define strict, elegant ATS Stylesheet
const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 36,
    paddingLeft: 45,
    paddingRight: 45,
    fontSize: 9.5,
    color: "#27272a", // neutral dark zinc
    fontFamily: "Helvetica",
    lineHeight: 1.45,
  },
  // Header section
  header: {
    alignItems: "center",
    marginBottom: 10,
  },
  name: {
    fontSize: 17,
    fontFamily: "Helvetica-Bold",
    color: "#09090b", // black-slate
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  title: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#b45309", // Warm Amber-Gold primary
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  contactBar: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    fontSize: 8,
    color: "#52525b",
    borderTopWidth: 0.5,
    borderTopColor: "#e4e4e7",
    paddingTop: 4,
    width: "100%",
  },
  contactDivider: {
    marginHorizontal: 5,
    color: "#a1a1aa",
  },
  
  // Section layout
  sectionTitle: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    color: "#09090b",
    borderBottomWidth: 0.75,
    borderBottomColor: "#09090b",
    paddingBottom: 1.5,
    marginTop: 10,
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  summaryText: {
    fontSize: 9.2,
    textAlign: "justify",
    lineHeight: 1.4,
    color: "#27272a",
  },
  
  // Experience/Education/Project Entry blocks
  entryBlock: {
    marginBottom: 6,
  },
  entryHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  entryTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
    color: "#09090b",
  },
  entryDuration: {
    fontSize: 8.5,
    fontFamily: "Helvetica",
    color: "#52525b",
    textAlign: "right",
  },
  entrySubHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    fontSize: 8.5,
    fontFamily: "Helvetica-Oblique",
    color: "#3f3f46",
    marginTop: 0.5,
  },
  
  // Custom Bullet point listing
  bulletList: {
    marginTop: 2,
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 1.5,
  },
  bulletSymbol: {
    width: 8,
    fontSize: 8.5,
    color: "#52525b",
    textAlign: "center",
  },
  bulletText: {
    flex: 1,
    fontSize: 9.2,
    textAlign: "justify",
    color: "#27272a",
    lineHeight: 1.4,
  },
  
  // Skills grid block
  skillsRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  skillsCategory: {
    fontFamily: "Helvetica-Bold",
    color: "#09090b",
    width: 100,
    fontSize: 9.2,
  },
  skillsList: {
    flex: 1,
    color: "#27272a",
    fontSize: 9.2,
  },

  // Certifications list style
  certRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2.5,
  },
  certTitle: {
    fontFamily: "Helvetica-Bold",
    color: "#09090b",
    fontSize: 9.2,
  },
  certIssuer: {
    fontFamily: "Helvetica",
    color: "#3f3f46",
  },
  certDate: {
    fontSize: 8.5,
    fontFamily: "Helvetica",
    color: "#52525b",
  }
});

interface ResumePDFProps {
  data: ResumeData;
}

export const ResumePDF: React.FC<ResumePDFProps> = ({ data }) => {
  const { personalInfo, summary, workExperience, education, projects, skills, certifications } = data;

  // Render contact line text blocks
  const renderContactInfo = () => {
    const contactItems: string[] = [];
    if (personalInfo.phone) contactItems.push(personalInfo.phone);
    if (personalInfo.email) contactItems.push(personalInfo.email);
    if (personalInfo.location) contactItems.push(personalInfo.location);
    if (personalInfo.website) contactItems.push(personalInfo.website.replace(/^(https?:\/\/)?(www\.)?/, ""));
    if (personalInfo.github) contactItems.push(personalInfo.github.replace(/^(https?:\/\/)?(www\.)?/, ""));
    if (personalInfo.linkedin) contactItems.push(personalInfo.linkedin.replace(/^(https?:\/\/)?(www\.)?/, ""));

    return (
      <View style={styles.contactBar}>
        {contactItems.map((item, idx) => (
          <React.Fragment key={idx}>
            <Text>{item}</Text>
            {idx < contactItems.length - 1 && <Text style={styles.contactDivider}>|</Text>}
          </React.Fragment>
        ))}
      </View>
    );
  };

  return (
    <Document title={`${personalInfo.fullName || "Resume"} - ATS Optimized`}>
      <Page size="LETTER" style={styles.page}>
        
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.fullName || "Your Name"}</Text>
          {personalInfo.professionalTitle && (
            <Text style={styles.title}>{personalInfo.professionalTitle}</Text>
          )}
          {renderContactInfo()}
        </View>

        {/* SUMMARY SECTION */}
        {summary && (
          <View>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summaryText}>{summary}</Text>
          </View>
        )}

        {/* WORK EXPERIENCE */}
        {workExperience && workExperience.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {workExperience.map((exp) => (
              <View key={exp.id} style={styles.entryBlock}>
                <View style={styles.entryHeaderRow}>
                  <Text style={styles.entryTitle}>{exp.position || "Position Title"}</Text>
                  <Text style={styles.entryDuration}>
                    {exp.startDate} – {exp.endDate || (exp.current ? "Present" : "")}
                  </Text>
                </View>
                <View style={styles.entrySubHeaderRow}>
                  <Text>{exp.company || "Company Name"}</Text>
                  <Text>{exp.location}</Text>
                </View>
                <View style={styles.bulletList}>
                  {exp.bulletPoints.map((bp, idx) => (
                    <View key={idx} style={styles.bulletRow}>
                      <Text style={styles.bulletSymbol}>•</Text>
                      <Text style={styles.bulletText}>{bp}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* PROJECTS SECTION */}
        {projects && projects.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Technical Projects</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={styles.entryBlock}>
                <View style={styles.entryHeaderRow}>
                  <Text style={styles.entryTitle}>
                    {proj.name || "Project Name"} {proj.role ? `(${proj.role})` : ""}
                  </Text>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <Text style={styles.entryDuration}>
                      [{proj.technologies.join(", ")}]
                    </Text>
                  )}
                </View>
                {proj.link && (
                  <View style={{ marginTop: 0.5, marginBottom: 1 }}>
                    <Text style={{ fontSize: 8, color: "#1d4ed8", textDecoration: "underline" }}>
                      {proj.link}
                    </Text>
                  </View>
                )}
                <View style={styles.bulletList}>
                  {proj.description.map((bp, idx) => (
                    <View key={idx} style={styles.bulletRow}>
                      <Text style={styles.bulletSymbol}>•</Text>
                      <Text style={styles.bulletText}>{bp}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* EDUCATION SECTION */}
        {education && education.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.entryBlock}>
                <View style={styles.entryHeaderRow}>
                  <Text style={styles.entryTitle}>
                    {edu.degree}{edu.major ? `, ${edu.major}` : ""}
                  </Text>
                  <Text style={styles.entryDuration}>
                    {edu.startDate} – {edu.endDate}
                  </Text>
                </View>
                <View style={styles.entrySubHeaderRow}>
                  <Text>{edu.institution}{edu.location ? `, ${edu.location}` : ""}</Text>
                  {edu.gpa && <Text>GPA: {edu.gpa}</Text>}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* SKILLS SECTION */}
        {skills && skills.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Technical Skills</Text>
            {skills.map((sk) => (
              <View key={sk.id} style={styles.skillsRow}>
                <Text style={styles.skillsCategory}>{sk.category}:</Text>
                <Text style={styles.skillsList}>{sk.skills.join(", ")}</Text>
              </View>
            ))}
          </View>
        )}

        {/* CERTIFICATIONS SECTION */}
        {certifications && certifications.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>Certifications & Awards</Text>
            {certifications.map((cert) => (
              <View key={cert.id} style={styles.certRow}>
                <Text style={styles.certTitle}>
                  {cert.name}
                  {cert.issuer ? <Text style={styles.certIssuer}> – {cert.issuer}</Text> : ""}
                </Text>
                <Text style={styles.certDate}>{cert.date}</Text>
              </View>
            ))}
          </View>
        )}

      </Page>
    </Document>
  );
};
