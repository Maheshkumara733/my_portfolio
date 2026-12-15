import { skillCategories } from '../../data/skills';
import SectionHeading from '../common/SectionHeading';
import SkillCategory from './SkillCategory';
import './Skills.css';

export default function SkillsSection() {
  const all = skillCategories.flatMap((c) => c.skills.filter((s) => s.length < 18));

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title={
            <>
              The <span className="italic-accent">toolkit</span> behind the apps.
            </>
          }
          subtitle="What I use day to day to design, build, integrate and ship mobile products."
        />
        <div className="skills">
          {skillCategories.map((cat, i) => (
            <SkillCategory key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>

      <div className="skills__marquee" aria-hidden="true">
        <div className="skills__track">
          {[...all, ...all].map((s, i) => (
            <span key={`${s}-${i}`}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
