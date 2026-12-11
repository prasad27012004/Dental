import React from 'react';
import { Link } from 'react-router-dom';

export default function GlossyButton({
  children,
  variant = 'plum',
  size = 'md',
  to,
  href,
  target,
  rel,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  const sizeClass = size === 'sm' ? 'btn-glossy--sm' : size === 'lg' ? 'btn-glossy--lg' : '';
  const classes = `btn-glossy btn-glossy--${variant} ${sizeClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={classes} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
