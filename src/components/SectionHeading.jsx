export default function SectionHeading({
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
      <HeadingTag className="display-title section-heading__title">{title}</HeadingTag>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
