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
    'bg-[#F95715] text-white hover:bg-[#E0480B] focus-visible:ring-[#F95715]',
  secondary:
    'bg-[#181B20] text-white hover:bg-[#262B33] focus-visible:ring-[#181B20]',
  white:
    'bg-white text-[#181B20] hover:bg-[#F3F4F6] focus-visible:ring-white',
  outline:
    'border border-[#D1D5DB] bg-white text-[#181B20] hover:border-[#F95715] hover:text-[#F95715] focus-visible:ring-[#F95715]',
  'outline-light':
    'border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs focus-visible:ring-white',
  ghost:
    'text-[#F95715] hover:bg-[#F95715]/10 focus-visible:ring-[#F95715]',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-xs font-semibold gap-1.5',
  md: 'px-5 py-2.5 text-sm font-semibold gap-2',
  lg: 'px-6 py-3.5 text-sm font-semibold gap-2',
};

export const Button: React.FC<ButtonProps | LinkButtonProps> = (props) => {
  const { variant = 'primary', size = 'md', className = '', children } = props;
  const classes = `inline-flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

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
