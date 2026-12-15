import Reveal from './Reveal';

export default function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  return (
    <Reveal className={`section-heading ${align === 'center' ? 'section-heading--center' : ''}`}>
      <span className="eyebrow">
        {index && <span className="section-index">{index}</span>}
        {eyebrow}
      </span>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__sub">{subtitle}</p>}
    </Reveal>
  );
}
