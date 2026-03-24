import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skills = [
  "Java",
  "C",
  "C++",
  "JavaScript",
  "Python",
  "Spring Boot",
  "Flutter",
  "React",
  "Node.js",
  "MongoDB",
  "MySQL",
  "Git",
];

const cards = [
  {
    title: "Career Objective",
    text: "Motivated Computer Applications student with strong analytical thinking and a passion for AI, cloud computing, and full stack development, focused on building scalable and impactful solutions.",
  },
  {
    title: "Technical Focus",
    text: "Comfortable across web, backend, and applied AI workflows using Java, Spring Boot, React, Node.js, Python, databases, and modern development tools.",
  },
  {
    title: "Working Style",
    text: "Strong problem solving, communication, and adaptability with a practical approach to building reliable applications and user-friendly digital experiences.",
  },
];

function AboutSection() {
  return (
    <section id="about" className="section-spacing">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="Developer focused on robust systems and refined user experiences."
          description="I'm Cyolla Menezes, a full stack developer who enjoys turning complex ideas into reliable applications. My work blends strong backend foundations, modern frontend engineering, and AI-powered thinking to deliver products that feel both smart and professional."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-[2rem] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300/75">
              Core Skills
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="rounded-full border border-sky-300/15 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-50"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {cards.map((card, index) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="glass-panel rounded-[1.75rem] p-6"
              >
                <div className="mb-6 h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-400/25 to-blue-600/25" />
                <h3 className="font-display text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {card.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
