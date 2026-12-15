import { Mail, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { telHref } from '../../utils/helpers';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import Reveal from '../common/Reveal';
import ContactForm from './ContactForm';
import './Contact.css';

const channels = [
  { label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, Icon: Mail },
  { label: 'Phone', value: personalInfo.phone, href: telHref(personalInfo.phone), Icon: Phone },
  { label: 'LinkedIn', value: 'maheshkumara-mp', href: personalInfo.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', value: 'View profile', href: personalInfo.github, Icon: GithubIcon },
];

export default function ContactSection() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact">
          <Reveal className="contact__panel" variant="left">
            <span className="eyebrow">
              <span className="section-index">05</span>
              Contact
            </span>
            <h2 className="contact__title">
              Let’s build something <em>great</em> together.
            </h2>
            <p className="contact__text">
              Have an exciting project, job opportunity or collaboration in mind? Feel free to get in touch.
            </p>

            <ul className="contact__channels">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="contact__ch-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <small>{label}</small>
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="contact__loc">
              <MapPin aria-hidden="true" /> {personalInfo.location}
            </p>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
