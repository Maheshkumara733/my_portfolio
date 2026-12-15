import { ArrowUpRight, Download, MapPin, Send } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { projects } from '../../data/projects';
import { heroBadges } from '../../data/skills';
import { useTypingText } from '../../hooks/useTypingText';
import Button from '../common/Button';
import DevCharacter from '../character/DevCharacter';
import './Hero.css';

const highlights = [
  { value: personalInfo.experienceYears, label: 'Years of experience' },
  { value: `${projects.length}`, label: 'Apps showcased' },
  { value: 'Solo & Team', label: 'Project experience' },
  { value: 'Android · iOS', label: 'Platforms shipped' },
];

export default function Hero() {
  const typed = useTypingText(personalInfo.roles);

  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__orb hero__orb--1" />
        <span className="hero__orb hero__orb--2" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__status enter" style={{ '--delay': '80ms' }}>
            <span className="hero__status-dot" />
            {personalInfo.availability}
          </p>

          <h1 className="hero__title enter" style={{ '--delay': '160ms' }}>
            Hi, I’m <span className="hero__name">{personalInfo.fullName}</span>
          </h1>

          <p className="hero__role enter" style={{ '--delay': '260ms' }}>
            <span className="hero__role-static">{personalInfo.headline.split('|')[0].trim()}</span>
            <span className="hero__role-sep">/</span>
            <span className="hero__typed" aria-live="off">
              {typed}
              <span className="hero__caret" aria-hidden="true" />
            </span>
          </p>

          <p className="hero__intro enter" style={{ '--delay': '360ms' }}>
            {personalInfo.intro}
          </p>

          <div className="hero__ctas enter" style={{ '--delay': '460ms' }}>
            <Button href="#projects" iconRight={ArrowUpRight}>
              View My Projects
            </Button>
            <Button href={personalInfo.resumeUrl} variant="outline" icon={Download} download>
              Download Resume
            </Button>
            <Button href="#contact" variant="ghost" icon={Send}>
              Contact Me
            </Button>
          </div>

          <p className="hero__meta enter" style={{ '--delay': '560ms' }}>
            <MapPin aria-hidden="true" /> {personalInfo.location} · {personalInfo.title} at{' '}
            {personalInfo.currentCompany}
          </p>
        </div>

        <div className="hero__visual enter" style={{ '--delay': '300ms' }}>
          <div className="hero__badges" aria-hidden="true">
            {heroBadges.slice(0, 5).map((b, i) => (
              <span key={b} className={`hero__badge hero__badge--${i + 1}`}>
                {b}
              </span>
            ))}
          </div>
          <DevCharacter />
        </div>
      </div>

      <div className="container">
        <dl className="hero__stats enter" style={{ '--delay': '650ms' }}>
          {highlights.map((h) => (
            <div key={h.label} className="hero__stat">
              <dt>{h.label}</dt>
              <dd>{h.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
