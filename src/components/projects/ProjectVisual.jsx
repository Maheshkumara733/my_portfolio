import Icon from '../common/Icon';

/* Mini illustrated app screens used until real screenshots are added. */
function Screen({ type }) {
  const line = (x, y, w, cls = 'pv-l') => <rect className={cls} x={x} y={y} width={w} height="5" rx="2.5" />;
  switch (type) {
    case 'ledger':
      return (
        <>
          <rect className="pv-card-accent" x="10" y="34" width="100" height="44" rx="8" />
          {line(18, 44, 40, 'pv-l-inv')}
          <rect className="pv-l-inv" x="18" y="56" width="58" height="10" rx="3" />
          {[90, 118, 146, 174].map((y, i) => (
            <g key={y}>
              <rect className="pv-card" x="10" y={y} width="100" height="22" rx="6" />
              <circle className={i % 2 ? 'pv-dot-ok' : 'pv-dot'} cx="22" cy={y + 11} r="4.5" />
              {line(32, y + 6, 40)}
              {line(32, y + 13, 26, 'pv-l-soft')}
              {line(86, y + 9, 16)}
            </g>
          ))}
        </>
      );
    case 'steps':
      return (
        <>
          {line(10, 36, 60)}
          {line(10, 46, 80, 'pv-l-soft')}
          {[66, 100, 134, 168].map((y, i) => (
            <g key={y}>
              <circle className={i < 2 ? 'pv-dot-ok' : 'pv-ring'} cx="20" cy={y + 8} r="7" />
              {i < 3 && <rect className="pv-l-soft" x="19" y={y + 16} width="2" height="20" />}
              <rect className="pv-card" x="34" y={y - 2} width="76" height="22" rx="6" />
              {line(42, y + 4, 44)}
              {line(42, y + 11, 28, 'pv-l-soft')}
            </g>
          ))}
        </>
      );
    case 'receipt':
      return (
        <>
          <rect className="pv-card" x="12" y="32" width="96" height="132" rx="6" />
          {line(22, 42, 50)}
          {[58, 72, 86, 100, 114].map((y) => (
            <g key={y}>
              {line(22, y, 44, 'pv-l-soft')}
              {line(82, y, 18, 'pv-l-soft')}
            </g>
          ))}
          <rect className="pv-l" x="22" y="128" width="76" height="1.5" />
          {line(22, 138, 30)}
          {line(74, 138, 26)}
          <rect className="pv-btn" x="12" y="176" width="96" height="22" rx="11" />
          {line(40, 184, 40, 'pv-l-inv')}
        </>
      );
    case 'rings':
      return (
        <>
          <circle className="pv-ring-bg" cx="60" cy="78" r="34" />
          <circle className="pv-ring-fg" cx="60" cy="78" r="34" strokeDasharray="150 214" />
          <circle className="pv-ring-bg" cx="60" cy="78" r="22" />
          <circle className="pv-ring-fg2" cx="60" cy="78" r="22" strokeDasharray="90 138" />
          {[128, 128, 166, 166].map((y, i) => (
            <rect key={i} className="pv-card" x={i % 2 ? 62 : 10} y={y} width="48" height="32" rx="7" />
          ))}
          {line(18, 136, 24)}
          {line(70, 136, 24)}
          {line(18, 174, 30)}
          {line(70, 174, 20)}
          <rect className="pv-card-accent" x="18" y="145" width="28" height="7" rx="3" />
        </>
      );
    case 'map':
      return (
        <>
          <rect className="pv-map" x="0" y="28" width="120" height="110" />
          <path className="pv-road" d="M-5 70 Q40 60 60 90 T125 100" />
          <path className="pv-road" d="M40 28 Q50 80 30 140" />
          <path className="pv-pin" d="M72 64 a10 10 0 1 1 20 0 c0 8 -10 16 -10 16 s-10 -8 -10 -16z" />
          <circle className="pv-l-inv" cx="82" cy="64" r="3.5" />
          <rect className="pv-card" x="10" y="148" width="100" height="56" rx="8" />
          <rect className="pv-card-accent" x="16" y="154" width="34" height="44" rx="6" />
          {line(56, 160, 44)}
          {line(56, 170, 30, 'pv-l-soft')}
          {line(56, 186, 26)}
        </>
      );
    case 'grid':
      return (
        <>
          <rect className="pv-card" x="10" y="34" width="100" height="16" rx="8" />
          {[0, 1, 2, 3].map((i) => {
            const x = i % 2 ? 62 : 10;
            const y = i < 2 ? 58 : 132;
            return (
              <g key={i}>
                <rect className={i === 1 ? 'pv-card-accent' : 'pv-card'} x={x} y={y} width="48" height="48" rx="8" />
                {line(x, y + 54, 36)}
                {line(x, y + 63, 22, 'pv-l-soft')}
              </g>
            );
          })}
        </>
      );
    case 'timeline':
      return (
        <>
          {line(10, 36, 54)}
          {[56, 92, 128, 164].map((y, i) => (
            <g key={y}>
              <rect className="pv-card" x="10" y={y} width="100" height="28" rx="7" />
              {line(18, y + 7, 46)}
              <rect className="pv-l-soft" x="18" y={y + 17} width="84" height="4" rx="2" />
              <rect className="pv-progress" x="18" y={y + 17} width={[70, 48, 30, 82][i]} height="4" rx="2" />
            </g>
          ))}
        </>
      );
    default:
      return (
        <>
          {[36, 66, 96, 126, 156].map((y, i) => (
            <g key={y}>
              <rect className="pv-card" x="10" y={y} width="100" height="24" rx="7" />
              <circle className={i === 0 ? 'pv-dot' : 'pv-ring'} cx="23" cy={y + 12} r="6" />
              {line(36, y + 7, 46)}
              {line(36, y + 14, 30, 'pv-l-soft')}
            </g>
          ))}
        </>
      );
  }
}

export default function ProjectVisual({ project, large = false }) {
  const cover = project.images?.[0];
  return (
    <div className={`pv ${large ? 'pv--large' : ''}`}>
      <span className="pv__icon" aria-hidden="true">
        <Icon name={project.icon} />
      </span>
      <div className="pv__phone">
        {cover ? (
          <img src={cover} alt={`${project.name} screenshot`} loading="lazy" />
        ) : (
          <svg viewBox="0 0 120 220" aria-hidden="true">
            <rect className="pv-bg" width="120" height="220" />
            <rect className="pv-notch" x="44" y="7" width="32" height="7" rx="3.5" />
            <text className="pv-title" x="10" y="26">
              {project.name}
            </text>
            <Screen type={project.accentScreen} />
          </svg>
        )}
      </div>
    </div>
  );
}
