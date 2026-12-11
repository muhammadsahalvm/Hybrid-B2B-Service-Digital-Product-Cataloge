import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * Official Nova Technologies & Trading logo mark and wordmark.
 */
export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isDarkBg = variant === 'dark';
  const wordmarkColor = isDarkBg ? '#FFFFFF' : '#0B1F3A';
  const subtitleColor = isDarkBg ? '#9CA3AF' : '#687586';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/images/nova-logo.png"
        alt="Nova Technologies & Trading Logo"
        className="h-10 w-10 rounded-md object-contain shrink-0 bg-[#232323] p-0.5"
      />

      <div className="flex flex-col leading-none">
        <span
          className="font-extrabold tracking-[0.12em] text-[18px] uppercase"
          style={{ color: wordmarkColor, fontFamily: 'var(--font-heading)' }}
        >
          NOVA
        </span>
        <span
          className="text-[9px] font-semibold tracking-[0.16em] mt-0.5 uppercase"
          style={{ color: subtitleColor }}
        >
          TECHNOLOGIES &amp; TRADING
        </span>
      </div>
    </div>
  );
};
