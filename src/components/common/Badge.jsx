export default function Badge({ variant = 'default', children, className = '' }) {
  const mod = variant === 'default' ? '' : `badge--${variant}`;
  return <span className={`badge ${mod} ${className}`}>{children}</span>;
}
