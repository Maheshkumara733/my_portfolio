import { Mail, Phone } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { telHref } from '../../utils/helpers';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';

const links = [
  { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail },
  { label: 'LinkedIn', href: personalInfo.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: personalInfo.github, Icon: GithubIcon },
  { label: 'Phone', href: personalInfo.phone ? telHref(personalInfo.phone) : '', Icon: Phone },
].filter((l) => l.href);

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`social ${className}`} style={{ display: 'flex', gap: '0.6rem' }}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            className="icon-btn"
            href={href}
            aria-label={label}
            title={label}
            {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
