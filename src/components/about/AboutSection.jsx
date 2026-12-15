import { Briefcase, CheckCircle2, Code2, Layers, LifeBuoy, MessagesSquare, Plug, Flame } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { projects } from '../../data/projects';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import './About.css';

const highlights = [
  { Icon: Code2, title: 'Mobile application development', text: 'Flutter & Dart apps for Android and iOS.' },
  { Icon: Layers, title: 'Full-stack project experience', text: 'Node.js, Express.js and PostgreSQL backends.' },
  { Icon: Plug, title: 'REST API integration', text: 'Clean data flow between app and server.' },
  { Icon: Flame, title: 'Firebase services', text: 'Auth, push notifications, analytics, Crashlytics.' },
  { Icon: LifeBuoy, title: 'Production maintenance', text: 'Debugging, releases and ongoing support.' },
  { Icon: MessagesSquare, title: 'Client requirements', text: 'Turning business needs into features.' },
];

const domains = ['Healthcare', 'Retail', 'E-commerce', 'Property Management', 'Business Management', 'Media'];

export default function AboutSection() {
  const soloCount = projects.filter((p) => /single-handedly/i.test(p.role)).length;

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              Turning business problems into <span className="italic-accent">polished</span> mobile apps.
            </>
          }
        />

        <div className="about">
          <Reveal className="about__story" variant="left">
            <p className="about__lead">
              I’m a Mobile Application Developer with {personalInfo.experienceYears} years of experience
              building mobile applications across healthcare, retail, e-commerce, property management and
              business management domains.
            </p>
            <p>
              I specialize in <strong>Flutter</strong> and <strong>Dart</strong>, with experience in backend
              integration using <strong>Node.js</strong>, <strong>Express.js</strong> and{' '}
              <strong>PostgreSQL</strong>.
            </p>
            <p>
              I’ve worked on both independent and team-based projects, taking responsibility for application
              architecture, UI development, API integration, testing, debugging and production maintenance.
            </p>

            <div className="about__domains">
              <span className="about__domains-label">Domains</span>
              {domains.map((d) => (
                <span key={d} className="badge badge--outline">
                  {d}
                </span>
              ))}
            </div>

            <div className="about__numbers">
              <div>
                <strong>{personalInfo.experienceYears}</strong>
                <span>years building apps</span>
              </div>
              <div>
                <strong>{projects.length}</strong>
                <span>projects showcased</span>
              </div>
              <div>
                <strong>{soloCount}</strong>
                <span>built single-handedly</span>
              </div>
              <div>
                <strong>2</strong>
                <span>companies</span>
              </div>
            </div>
          </Reveal>

          <ul className="about__grid">
            {highlights.map(({ Icon, title, text }, i) => (
              <Reveal as="li" key={title} className="about__card card card--hover" delay={i * 70}>
                <span className="about__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal className="about__currently card" variant="scale">
          <Briefcase aria-hidden="true" />
          <p>
            Currently a <strong>{personalInfo.title}</strong> at <strong>{personalInfo.currentCompany}</strong>,
            building end-to-end mobile and backend solutions.
          </p>
          <CheckCircle2 aria-hidden="true" className="about__check" />
        </Reveal>
      </div>
    </section>
  );
}
