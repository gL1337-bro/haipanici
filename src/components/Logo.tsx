import React from 'react';

interface LogoProps {
  onClick?: () => void;
  className?: string;
  size?: 'normal' | 'large';
}

export const Logo: React.FC<LogoProps> = ({ onClick, className = '', size = 'normal' }) => {
  const isLarge = size === 'large';

  return (
    <button
      onClick={onClick}
      className={`group flex items-center gap-3.5 text-left focus:outline-none transition-transform active:scale-95 cursor-pointer ${className}`}
      aria-label="Haipanici"
    >
      {/* Circular Dark Charred-Wood Badge with Fire Icon */}
      <div className={`relative flex items-center justify-center rounded-full bg-[#1C1916] border border-[#F4B41A]/80 shadow-md group-hover:border-[#FFC83B] transition-colors ${
        isLarge ? 'w-14 h-14' : 'w-11 h-11'
      }`}>
        {/* Wood Texture Detail / Hairline Inner Ring */}
        <div className="absolute inset-1 rounded-full border border-[#26211C] pointer-events-none" />

        {/* Minimalist Fire / Ember Vector Icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F4B41A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${isLarge ? 'w-7 h-7' : 'w-5 h-5'} transition-transform group-hover:scale-110 duration-300`}
        >
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z" />
        </svg>
      </div>

      {/* Brand Name in Kaufmann (handwritten) */}
      <span
        className={`font-kaufmann text-[#F4B41A] tracking-wide group-hover:text-[#FFC83B] transition-colors leading-none select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] ${
          isLarge ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'
        }`}
      >
        Haipanici
      </span>
    </button>
  );
};
