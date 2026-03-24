import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/projects";

function ProjectsSection() {
  return (
    <section id="projects" className="section-spacing">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work that balances product thinking with technical depth."
          description="These projects reflect the way I approach development: clear problem solving, maintainable architecture, and interfaces that remain approachable while handling meaningful functionality."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="project-card"
            >
              <div className="project-card__inner glass-panel h-full rounded-[1.8rem] p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-sky-300/75">
                      Project {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-400/20 to-blue-600/20" />
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
