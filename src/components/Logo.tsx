import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Clean industrial wordmark & geometric mark for Nova Technologies and Trading.
 */
export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isDarkBg = variant === 'dark';
  const wordmarkColor = isDarkBg ? '#FFFFFF' : '#181B20';
  const subtitleColor = isDarkBg ? '#9CA3AF' : '#5F6672';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 2H26L34 10V34H10L2 26V2Z"
          stroke={wordmarkColor}
          strokeWidth="2.2"
        />
        <path
          d="M11 25V11L25 25V11"
          stroke={wordmarkColor}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <rect x="23" y="9" width="4" height="4" fill="#F95715" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-bold tracking-[0.14em] text-[18px] uppercase"
          style={{ color: wordmarkColor, fontFamily: 'var(--font-heading)' }}
        >
          NOVA<span className="text-[#F95715]">.</span>
        </span>
        <span
          className="text-[8.5px] font-semibold tracking-[0.18em] mt-0.5 uppercase"
          style={{ color: subtitleColor }}
        >
          TECHNOLOGIES &amp; TRADING
        </span>
      </div>
    </div>
  );
};
