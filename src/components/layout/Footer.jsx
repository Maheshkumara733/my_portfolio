import { ArrowUp } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { personalInfo } from '../../data/personalInfo';
import SocialLinks from '../contact/SocialLinks';
import './Footer.css';

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="nav__mark">{personalInfo.initials}</span>
            <p className="footer__tagline">
              {personalInfo.fullName} — {personalInfo.headline}. Crafting reliable mobile experiences with
              Flutter, from first screen to production.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="footer__links">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <SocialLinks />
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {personalInfo.fullName}. All rights reserved.
          </p>
          <a href="#home" className="footer__top-link">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
