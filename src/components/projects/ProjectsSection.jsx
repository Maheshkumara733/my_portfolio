import { useCallback, useMemo, useState } from 'react';
import { projectFilters, projects } from '../../data/projects';
import Reveal from '../common/Reveal';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from './ProjectCard';
import ProjectDetails from './ProjectDetails';
import ProjectFilter from './ProjectFilter';
import './Projects.css';

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => {
    const c = { All: projects.length };
    projectFilters.slice(1).forEach((f) => {
      c[f] = projects.filter((p) => p.filter.includes(f)).length;
    });
    return c;
  }, []);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.filter.includes(filter))),
    [filter],
  );

  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title={
            <>
              Apps I’ve <span className="italic-accent">designed, built</span> and shipped.
            </>
          }
          subtitle="A mix of independent and team projects across healthcare, retail, property and commerce. Tap any project for details."
        />

        <Reveal>
          <ProjectFilter filters={projectFilters} active={filter} counts={counts} onChange={setFilter} />
        </Reveal>

        <div className="project-grid" key={filter}>
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} onOpen={setSelected} style={{ '--delay': `${i * 70}ms` }} />
          ))}
        </div>
      </div>

      <ProjectDetails project={selected} onClose={close} />
    </section>
  );
}
