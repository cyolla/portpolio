import { motion } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="section-shell pt-5">
        <nav className="glass-panel flex items-center justify-between rounded-full px-4 py-3 md:px-6">
          <a href="#home" className="font-display text-lg font-semibold tracking-[0.18em] text-ice">
            CYOLLA
          </a>

          <div className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-300/60 hover:bg-sky-400/20"
          >
            Let&apos;s Talk
          </a>
        </nav>
      </div>
    </motion.header>
  );
}

export default Navbar;
