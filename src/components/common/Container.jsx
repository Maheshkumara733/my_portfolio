export default function Container({ narrow = false, className = '', children }) {
  return <div className={`container ${narrow ? 'container--narrow' : ''} ${className}`}>{children}</div>;
}
