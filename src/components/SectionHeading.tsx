import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-2 h-2 bg-[#F95715]" aria-hidden="true" />
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
              light ? 'text-white/60' : 'text-[#5F6672]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-[36px] font-bold uppercase leading-[1.1] tracking-tight ${
          light ? 'text-white' : 'text-[#181B20]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
            light ? 'text-[#9CA3AF]' : 'text-[#5F6672]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
