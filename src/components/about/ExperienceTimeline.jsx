import { GraduationCap, MapPin } from 'lucide-react';
import { education, experience } from '../../data/experience';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Experience.css';

export default function ExperienceTimeline() {
  const [lineRef, lineVisible] = useScrollAnimation({ threshold: 0.05 });

  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title={
            <>
              Where I’ve been <span className="italic-accent">building</span>.
            </>
          }
        />

        <div className="xp">
          <ol ref={lineRef} className={`timeline ${lineVisible ? 'is-drawn' : ''}`}>
            {experience.map((job, i) => (
              <Reveal as="li" key={job.id} className="timeline__item" variant="right" delay={i * 150}>
                <span className={`timeline__marker ${job.current ? 'is-current' : ''}`} aria-hidden="true" />
                <div className="timeline__card card card--hover">
                  <div className="timeline__top">
                    <span className="timeline__period">{job.period}</span>
                    {job.current && <span className="badge badge--accent">Current</span>}
                  </div>
                  <h3 className="timeline__role">{job.role}</h3>
                  <p className="timeline__company">
                    {job.company}
                    <span>
                      <MapPin aria-hidden="true" /> {job.location}
                    </span>
                  </p>
                  <p className="timeline__summary">{job.summary}</p>
                  <ul className="timeline__list">
                    {job.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>

          <aside className="edu">
            {education.map((e) => (
              <Reveal key={e.id} className="edu__card card" variant="left">
                <span className="edu__icon">
                  <GraduationCap aria-hidden="true" />
                </span>
                <p className="eyebrow">Education</p>
                <h3 className="edu__degree">{e.degree}</h3>
                <p className="edu__school">{e.institution}</p>
                <div className="edu__meta">
                  <span>{e.period}</span>
                  <span className="edu__score">{e.score}</span>
                </div>
              </Reveal>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
