import { ArrowUpRight } from 'lucide-react';
import Badge from '../common/Badge';
import ProjectVisual from './ProjectVisual';

export default function ProjectCard({ project, onOpen, style }) {
  return (
    <article className="project-card card" style={style}>
      <button
        type="button"
        className="project-card__hit"
        onClick={() => onOpen(project)}
        aria-label={`View details for ${project.name}`}
      />
      <ProjectVisual project={project} />
      <div className="project-card__body">
        <p className="project-card__cat">{project.category}</p>
        <h3 className="project-card__name">{project.name}</h3>
        <p className="project-card__summary">{project.summary}</p>
        <ul className="project-card__tech">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
          {project.tech.length > 4 && (
            <li>
              <Badge variant="outline">+{project.tech.length - 4}</Badge>
            </li>
          )}
        </ul>
        <span className="project-card__more" aria-hidden="true">
          View details <ArrowUpRight />
        </span>
      </div>
    </article>
  );
}
