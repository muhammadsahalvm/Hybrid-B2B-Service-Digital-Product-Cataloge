import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) => {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 mb-2.5 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="w-2 h-2 rounded-full bg-[#0B1F3A]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.12] text-[#111111]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#555E6B]">
          {description}
        </p>
      )}
    </div>
  );
};
