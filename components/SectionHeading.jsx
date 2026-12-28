export default function SectionHeading({ id, eyebrow, title, intro, as: Tag = "h2", light = false }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-gold">{eyebrow}</p>}
      <Tag id={id} className={`text-3xl font-semibold leading-tight md:text-4xl ${light ? "!text-white" : ""}`}>{title}</Tag>
      <span className="mx-auto mt-4 block h-0.5 w-14 bg-gold" aria-hidden />
      {intro && <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}
