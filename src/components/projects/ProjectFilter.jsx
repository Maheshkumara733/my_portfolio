export default function ProjectFilter({ filters, active, counts, onChange }) {
  return (
    <div className="project-filter" role="tablist" aria-label="Filter projects by category">
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          role="tab"
          aria-selected={active === f}
          className={`project-filter__btn ${active === f ? 'is-active' : ''}`}
          onClick={() => onChange(f)}
        >
          {f}
          <span className="project-filter__count">{counts[f] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
