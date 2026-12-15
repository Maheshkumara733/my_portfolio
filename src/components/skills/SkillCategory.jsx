import Icon from '../common/Icon';
import Reveal from '../common/Reveal';

export default function SkillCategory({ category, index }) {
  return (
    <Reveal className="skill-cat card card--hover" delay={index * 90}>
      <div className="skill-cat__head">
        <span className="skill-cat__icon">
          <Icon name={category.icon} />
        </span>
        <span className="skill-cat__num">0{index + 1}</span>
      </div>
      <h3 className="skill-cat__title">{category.title}</h3>
      <p className="skill-cat__blurb">{category.blurb}</p>
      <ul className="skill-cat__list">
        {category.skills.map((skill) => (
          <li key={skill} className="skill-chip">
            {skill}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
