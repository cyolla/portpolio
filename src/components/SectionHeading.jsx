function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-sky-300/80">
        {eyebrow}
      </p>
      <h2 className="section-title text-4xl font-semibold text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">
        {description}
      </p>
    </div>
  );
}

export default SectionHeading;
