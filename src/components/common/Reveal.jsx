import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/**
 * Wraps children in a scroll-triggered animation.
 * variant: fade | up | left | right | scale
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const [ref, visible] = useScrollAnimation();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
