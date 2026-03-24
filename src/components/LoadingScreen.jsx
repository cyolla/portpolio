import { motion } from "framer-motion";

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="h-18 w-18 rounded-2xl border border-sky-400/40 bg-sky-400/10 shadow-[0_0_40px_rgba(56,189,248,0.25)]"
        />
        <div className="space-y-2 text-center">
          <p className="font-display text-2xl font-semibold tracking-[0.18em] text-white">
            CYOLLA MENEZES
          </p>
          <p className="text-sm uppercase tracking-[0.35em] text-sky-200/80">
            Building immersive web experiences
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
