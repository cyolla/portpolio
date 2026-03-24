import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const contactItems = [
  {
    label: "Email",
    value: "cyollamenezes3@gmail.com",
    href: "mailto:cyollamenezes3@gmail.com",
    icon: "@",
  },
  {
    label: "Phone",
    value: "+91 63620 78547",
    href: "tel:+916362078547",
    icon: "P",
  },
  {
    label: "Location",
    value: "Karnataka, India",
    href: "https://maps.google.com/?q=Karnataka,India",
    icon: "L",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/cyollamenezes",
    href: "https://www.linkedin.com/in/cyollamenezes",
    icon: "in",
  },
  {
    label: "GitHub",
    value: "github.com/cyolla",
    href: "https://github.com/cyolla",
    icon: "GH",
  },
];

function ContactSection() {
  return (
    <section id="contact" className="section-spacing pb-20">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel-strong rounded-[2rem] p-6 md:p-8">
            <SectionHeading
              eyebrow="Contact"
              title="Let's turn ideas into polished digital products."
              description="Reach out for internships, freelance work, collaborations, or full-time opportunities. I've added your direct contact details here so the section feels useful and recruiter-friendly."
            />

            <div className="mt-8 grid gap-4 text-slate-300">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="contact-link"
                >
                  <div className="flex items-center gap-4">
                    <span className="contact-icon">{item.icon}</span>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-sky-300/70">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white md:text-base">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <span className="text-sky-200/80">Open</span>
                </a>
              ))}

              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 text-sm leading-7 text-slate-300">
                Clean communication, strong engineering, and polished delivery stay
                at the center of how I like to work.
              </div>
            </div>
          </div>

          <motion.form
            whileHover={{ y: -4 }}
            className="glass-panel-strong rounded-[2rem] p-6 md:p-8"
          >
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.32em] text-sky-300/75">
                Quick Message
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-white">
                Start a conversation
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                This form is currently a clean UI block for your portfolio and can
                later be connected to EmailJS, Formspree, or a backend endpoint.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">
                  Name
                </span>
                <input type="text" placeholder="Your name" className="field-style" />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">
                  Email
                </span>
                <input type="email" placeholder="Your email" className="field-style" />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-slate-200">
                Message
              </span>
              <textarea
                rows="6"
                placeholder="Tell me about your project or idea"
                className="field-style resize-none"
              />
            </label>

            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(37,99,235,0.35)] transition hover:scale-[1.01]"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
