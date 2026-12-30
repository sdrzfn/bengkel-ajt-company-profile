import React from 'react';

interface LogoAJTProps {
  variant?: 'default' | 'light';
  className?: string;
  src?: string;
}

export const LogoAJT: React.FC<LogoAJTProps> = ({
  variant = 'default',
  className = '',
  src = '/ajt-logo-no-bg.webp',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={src}
        alt="Agung Jaya Teknik logo"
        width="120"
        height="100"
        className="inline-block"
      />

      {/* Wordmark & Subtitle */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center tracking-tight font-extrabold text-2xl">
          <span style={{ color: isLight ? '#FFFFFF' : '#0B2239' }} className="relative inline-flex flex-col items-center">
            
            <svg
              width="8"
              height="6"
              viewBox="0 0 10 8"
              className="-mt-1.5"
              fill={isLight ? '#8BB8D9' : '#4A7C9E'}
            >
              
            </svg>
          </span>
          <span style={{ color: isLight ? '#FFFFFF' : '#0B2239' }}></span>
        </div>
        {/* <span
          style={{ color: isLight ? '#CBE0F0' : '#1E3F5E' }}
          className="text-[11px] font-semibold italic tracking-wide mt-0.5"
        >
          Bengkel Las &amp; Bubut
        </span> */}
      </div>
    </div>
  );
};
