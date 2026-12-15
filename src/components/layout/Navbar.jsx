import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navLinks } from '../../data/navigation';
import { personalInfo } from '../../data/personalInfo';
import { useActiveSection } from '../../hooks/useActiveSection';
import Button from '../common/Button';
import ThemeToggle from '../common/ThemeToggle';
import './Navbar.css';

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__brand" onClick={() => setOpen(false)}>
          <span className="nav__mark">{personalInfo.initials}</span>
          <span className="nav__name">{personalInfo.shortName}</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ '--i': i }}>
                <a
                  href={`#${link.id}`}
                  className={`nav__link ${active === link.id ? 'is-active' : ''}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href={personalInfo.resumeUrl}
            size="sm"
            icon={Download}
            className="nav__resume nav__resume--mobile"
            download
          >
            Download Resume
          </Button>
        </nav>

        <div className="nav__actions">
          <ThemeToggle />
          <Button href={personalInfo.resumeUrl} size="sm" icon={Download} className="nav__resume" download>
            Resume
          </Button>
          <button
            type="button"
            className="nav__burger icon-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
