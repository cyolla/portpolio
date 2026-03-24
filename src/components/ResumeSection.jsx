import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const technicalGroups = [
  { title: "Languages", items: ["C", "C++", "Java", "Python", "JavaScript"] },
  { title: "Web", items: ["HTML", "CSS", "JavaScript", "React"] },
  { title: "Database", items: ["MySQL", "JDBC", "PL/SQL", "MongoDB"] },
  { title: "Frameworks", items: ["Spring Boot", "Flutter"] },
  {
    title: "Core",
    items: ["OOP", "Data Structures & Algorithms", "Multithreading", "Exception Handling"],
  },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Eclipse"] },
  { title: "CI/CD", items: ["GitHub Actions (Basics)"] },
  { title: "OS", items: ["Windows", "Linux"] },
];

const education = [
  {
    degree: "MCA - Master of Computer Applications",
    school: "Nitte University",
    period: "2024 - 2026",
  },
  {
    degree: "BCA - Bachelor of Computer Applications",
    school: "Mangalore University",
    period: "2021 - 2024",
  },
  {
    degree: "PUC - RN Shetty PU College, Kundapura",
    school: "",
    period: "2019 - 2021",
  },
  {
    degree: "SSLC - Holy Rosary EM High School, Kundapura",
    school: "",
    period: "2018 - 2019",
  },
];

const experience = [
  {
    title: "Full Stack Developer Intern",
    company: "Softminds Solutions",
    period: "Dec 2025 - Jan 2026",
    text: "Worked on real-world web applications, gaining experience in frontend and backend development.",
  },
  {
    title: "Frontend Developer",
    company: "Freelance",
    period: "Jan 2026 - Present",
    text: "Designed and developed responsive and user-friendly web interfaces.",
  },
];

const certifications = [
  "Cloud Computing - Wipro (2025)",
  "Flutter - NMAM Institute of Technology (2024)",
  "Data Science Certification (2023)",
  "Crash Course on Python - Google (2024)",
  "AI & ML Internship - Kodacy (2025)",
  "MongoDB - Udemy (2024)",
];

const softSkills = [
  "Strong Analytical Thinking",
  "Problem Solving",
  "Effective Communication",
  "Team Collaboration",
  "Adaptability",
];

const interests = ["Artificial Intelligence", "Cloud Computing", "Technology Strategy"];
const spokenLanguages = ["English", "Kannada", "Hindi", "Konkani"];

function Block({ title, children }) {
  return (
    <div className="glass-panel-strong rounded-[2rem] p-6 md:p-8">
      <h3 className="font-display text-2xl font-semibold text-white">{title}</h3>
      <div className="mt-6">{children}</div>
    </div>
  );
}

function ResumeSection() {
  return (
    <section id="resume" className="section-spacing">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Resume"
          title="A fuller snapshot of my technical background and professional profile."
          description="This section brings together my technical toolkit, education, experience, certifications, strengths, and interests in a clean portfolio format without including CGPA or percentage details."
        />

        <div className="mt-12 grid gap-6">
          <Block title="Technical Skills">
            <div className="grid gap-4 md:grid-cols-2">
              {technicalGroups.map((group, index) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300/75">
                    {group.title}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {group.items.join(", ")}
                  </p>
                </motion.div>
              ))}
            </div>
          </Block>

          <div className="grid gap-6 lg:grid-cols-2">
            <Block title="Education">
              <div className="timeline-column space-y-5">
                {education.map((item, index) => (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className="timeline-card rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                  >
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <h4 className="text-lg font-semibold text-white">{item.degree}</h4>
                      <span className="text-sm font-medium text-sky-200">{item.period}</span>
                    </div>
                    {item.school && (
                      <p className="mt-2 text-sm text-slate-300">{item.school}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </Block>

            <Block title="Experience">
              <div className="timeline-column space-y-5">
                {experience.map((item, index) => (
                  <motion.div
                    key={`${item.title}-${item.company}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className="timeline-card rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                  >
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                        <p className="text-sm text-sky-200">{item.company}</p>
                      </div>
                      <span className="text-sm font-medium text-slate-300">{item.period}</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </Block>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Block title="Certifications">
              <div className="grid gap-3">
                {certifications.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </Block>

            <div className="grid gap-6">
              <Block title="Soft Skills">
                <div className="flex flex-wrap gap-3">
                  {softSkills.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-sky-300/15 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Block>

              <Block title="Interests & Languages">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300/75">
                    Interests
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {interests.join(" | ")}
                  </p>
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300/75">
                    Languages
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {spokenLanguages.join(", ")}
                  </p>
                </div>
              </Block>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResumeSection;
