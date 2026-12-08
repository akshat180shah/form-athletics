export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  dark = false,
  as: HeadingTag = 'h2',
  className = '',
}) {
  return (
    <div
      className={`section-heading ${dark ? 'section-heading--dark' : ''} ${className}`.trim()}
    >
      {eyebrow && (
        <span className={`eyebrow ${dark ? 'eyebrow--light' : ''}`}>{eyebrow}</span>
      )}
      <HeadingTag id={id} className="display-title section-heading__title">
        {title}
      </HeadingTag>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
