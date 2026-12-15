/**
 * Reusable button. Renders <a> when `href` is set, otherwise <button>.
 * variant: primary | secondary | outline | ghost   size: md | sm
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  icon: Icon,
  iconRight: IconRight,
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn--${variant} ${size === 'sm' ? 'btn--sm' : ''} ${className}`;
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && <IconRight aria-hidden="true" className="btn__arrow" />}
    </>
  );

  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
