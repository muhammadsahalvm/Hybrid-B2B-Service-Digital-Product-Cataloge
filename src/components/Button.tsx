import React from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-light' | 'ghost' | 'white';
type Size = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type LinkButtonProps = ButtonBaseProps & {
  to: string;
  state?: unknown;
  onClick?: () => void;
};

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#0B1F3A] text-white hover:bg-[#081529] focus-visible:ring-[#0B1F3A]',
  secondary:
    'bg-[#111111] text-white hover:bg-[#0B1F3A] focus-visible:ring-[#111111]',
  white:
    'bg-white text-[#111111] border border-[#E5E7EB] hover:border-[#0B1F3A] hover:text-[#0B1F3A] focus-visible:ring-[#0B1F3A]',
  outline:
    'border border-[#D1D5DB] bg-white text-[#111111] hover:border-[#0B1F3A] hover:text-[#0B1F3A] focus-visible:ring-[#0B1F3A]',
  'outline-light':
    'border border-[#0B1F3A]/40 bg-[#0B1F3A]/10 text-[#081529] hover:bg-[#0B1F3A] hover:text-white focus-visible:ring-[#0B1F3A]',
  ghost:
    'text-[#0B1F3A] hover:bg-[#0B1F3A]/10 focus-visible:ring-[#0B1F3A]',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs font-semibold gap-1.5 rounded-full',
  md: 'px-5 py-2.5 text-sm font-semibold gap-2 rounded-full',
  lg: 'px-6 py-3 text-sm font-semibold gap-2 rounded-full',
};

export const Button: React.FC<ButtonProps | LinkButtonProps> = (props) => {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `inline-flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:bg-[#E5E7EB] disabled:text-[#6B7280] disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} state={props.state} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...buttonRest } = props as ButtonProps;
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
};
