import { motion } from "framer-motion";

const quickFacts = [
  { label: "Location", value: "Karnataka, India" },
  { label: "Open For", value: "Full-Time Job" },
];

const highlights = [
  "Responsive web applications",
  "Java and Spring Boot backend systems",
  "React interfaces with clean UX",
  "AI-driven project workflows",
];

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28"
    >
      <div className="section-shell hero-frame rounded-[2rem] px-4 pb-8 pt-6 md:px-8 md:pb-10 md:pt-8">
        <div className="hero-grid" />
        <div className="grid items-center gap-12 pb-8 pt-8 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="section-kicker text-sm">
            Available for impactful full stack and AI-driven product builds
          </div>

          <h1 className="section-title mt-7 text-5xl font-semibold leading-tight text-white sm:text-6xl xl:text-7xl">
            Cyolla <span className="text-gradient">Menezes</span>
          </h1>

          <p className="mt-5 text-xl font-medium text-sky-100/90 md:text-2xl">
            Full Stack Developer | Java | React | AI
          </p>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
            I design modern, production-ready applications with elegant frontends,
            dependable backend systems, and immersive experiences that make
            products feel premium from the first interaction.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {quickFacts.map((fact) => (
              <div key={fact.label} className="metric-card rounded-[1.4rem] p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-sky-300/70">
                  {fact.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-7 py-3.5 text-center text-sm font-semibold text-white shadow-[0_18px_40px_rgba(37,99,235,0.35)] transition hover:scale-[1.02]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="glass-panel rounded-full px-7 py-3.5 text-center text-sm font-semibold text-slate-100 transition hover:border-sky-300/40"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <a href="mailto:cyollamenezes3@gmail.com" className="transition hover:text-sky-300">
              cyollamenezes3@gmail.com
            </a>
            <span className="hidden text-slate-500 sm:inline">/</span>
            <a href="https://github.com/cyolla" target="_blank" rel="noreferrer" className="transition hover:text-sky-300">
              github.com/cyolla
            </a>
            <span className="hidden text-slate-500 sm:inline">/</span>
            <a href="https://www.linkedin.com/in/cyollamenezes" target="_blank" rel="noreferrer" className="transition hover:text-sky-300">
              linkedin.com/in/cyollamenezes
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-6 -z-10 rounded-full bg-sky-400/20 blur-3xl" />
          <div className="hero-glow glass-panel-strong relative overflow-hidden rounded-[2rem] p-6 md:min-h-[520px] md:p-8">
            <div className="hero-preview-orb hero-preview-orb--one" />
            <div className="hero-preview-orb hero-preview-orb--two" />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-sky-300/75">
                  Professional Profile
                </p>
                <h3 className="mt-4 font-display text-3xl font-semibold text-white md:text-4xl">
                  Building modern digital products with clean engineering and polished UI.
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300 md:text-base">
                  A portfolio focused on production-ready development, thoughtful design,
                  and practical problem solving across frontend, backend, and AI-led work.
                </p>
              </div>

              <div className="mt-8 grid gap-3">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
