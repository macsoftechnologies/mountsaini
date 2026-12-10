import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '../../utils/helpers';

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'gold' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  to?: string;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  onClick?: (e: React.MouseEvent) => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  className = '',
  disabled = false,
  type = 'button',
  icon,
  iconPosition = 'right',
  onClick,
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-6 py-3 gap-2',
    lg: 'text-base px-8 py-3.5 gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary: 'bg-church-navy text-white hover:bg-church-navy-800 focus-visible:ring-church-navy shadow-sm hover:shadow-md active:scale-95',
    gold: 'bg-church-gold text-church-navy font-semibold hover:bg-church-gold-400 focus-visible:ring-church-gold shadow-gold hover:shadow-lg active:scale-95',
    secondary: 'bg-church-slate text-white hover:bg-church-slate-dark focus-visible:ring-church-slate active:scale-95',
    outline: 'border-2 border-church-navy text-church-navy hover:bg-church-navy hover:text-white focus-visible:ring-church-navy active:scale-95',
    white: 'bg-white text-church-navy hover:bg-church-cream-warm focus-visible:ring-white shadow-soft hover:shadow-md active:scale-95',
    ghost: 'text-church-navy hover:bg-church-navy-50 active:scale-95',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </>
  );

  const classes = cn(baseStyles, sizeStyles[size], variantStyles[variant], className);

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
};
