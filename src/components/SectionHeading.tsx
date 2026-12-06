import React from 'react';

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
}

/**
 * Centered heading used by every home section.
 * Mirrors the reference: small spaced label on top, large bold title below.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  description,
  tone = 'light',
}) => {
  const dark = tone === 'dark';
  return (
    <div className="max-w-2xl mx-auto text-center mb-10 lg:mb-14">
      <p
        className={`text-xs sm:text-sm font-medium uppercase tracking-[0.22em] ${
          dark ? 'text-[#8BB8D9]' : 'text-[#4A7C9E]'
        }`}
      >
        {label}
      </p>
      <h2
        className={`mt-2 text-3xl sm:text-4xl font-bold tracking-tight ${
          dark ? 'text-white' : 'text-[#0B2239]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-3 text-sm sm:text-base leading-relaxed ${
            dark ? 'text-[#CBE0F0]' : 'text-[#365573]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
