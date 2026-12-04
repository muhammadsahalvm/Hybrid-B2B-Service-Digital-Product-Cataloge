import React from 'react';

interface StarburstProps {
  className?: string;
  color?: string;
}

/**
 * Signature 12-point industrial starburst motif used across the Nova redesign.
 */
export const Starburst: React.FC<StarburstProps> = ({
  className = 'w-5 h-5',
  color = '#F95715',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 1L18.6 10.2L26.6 5.4L21.8 13.4L31 16L21.8 18.6L26.6 26.6L18.6 21.8L16 31L13.4 21.8L5.4 26.6L10.2 18.6L1 16L10.2 13.4L5.4 5.4L13.4 10.2L16 1Z"
      fill={color}
    />
  </svg>
);

interface PixelGridProps {
  className?: string;
  tone?: 'light' | 'dark';
}

/**
 * Subtle stepped pixel-square architectural corner motif.
 */
export const PixelGrid: React.FC<PixelGridProps> = ({
  className = '',
  tone = 'light',
}) => {
  const fill = tone === 'dark' ? 'bg-white/[0.06]' : 'bg-black/[0.05]';
  const fillAlt = tone === 'dark' ? 'bg-white/[0.03]' : 'bg-black/[0.025]';

  return (
    <div
      className={`pointer-events-none grid grid-cols-3 gap-0 w-24 h-24 ${className}`}
      aria-hidden="true"
    >
      <div className={fill} />
      <div />
      <div className={fillAlt} />
      <div />
      <div className={fill} />
      <div className={fill} />
      <div className={fillAlt} />
      <div className={fill} />
      <div />
    </div>
  );
};
