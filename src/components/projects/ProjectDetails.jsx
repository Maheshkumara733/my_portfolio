import { CheckCircle2, Smartphone, User, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Badge from '../common/Badge';
import ProjectVisual from './ProjectVisual';

/** Accessible modal with full project details. */
export default function ProjectDetails({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    const prev = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div className="modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__panel" role="dialog" aria-modal="true" aria-labelledby="project-title">
        <button ref={closeRef} type="button" className="modal__close icon-btn" onClick={onClose} aria-label="Close">
          <X />
        </button>

        <div className="modal__visual">
          <ProjectVisual project={project} large />
          {project.images.length > 1 && (
            <div className="modal__gallery">
              {project.images.slice(1).map((src) => (
                <img key={src} src={src} alt={`${project.name} screen`} loading="lazy" />
              ))}
            </div>
          )}
        </div>

        <div className="modal__content">
          <p className="project-card__cat">{project.category}</p>
          <h3 id="project-title" className="modal__title">
            {project.name}
          </h3>

          <div className="modal__meta">
            <span>
              <User aria-hidden="true" /> {project.role}
            </span>
            <span>
              <Smartphone aria-hidden="true" /> {project.platforms.join(' · ')}
            </span>
          </div>

          <p className="modal__desc">{project.description}</p>

          {project.features.length > 0 && (
            <>
              <h4 className="modal__sub">Key features</h4>
              <ul className="modal__features">
                {project.features.map((f) => (
                  <li key={f}>
                    <CheckCircle2 aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h4 className="modal__sub">Technologies</h4>
          <ul className="project-card__tech">
            {project.tech.map((t) => (
              <li key={t}>
                <Badge variant="accent">{t}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body,
  );
}
