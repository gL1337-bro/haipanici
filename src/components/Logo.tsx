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
      className={`group flex items-center gap-3 text-left focus:outline-none transition-transform active:scale-95 ${className}`}
      aria-label="#Haipanici author's kitchen"
    >
      {/* Circular Dark Charred-Wood Badge */}
      <div className={`relative flex items-center justify-center rounded-full bg-[#1C1916] border border-[#F4B41A]/80 shadow-md group-hover:border-[#FFC83B] transition-colors ${
        isLarge ? 'w-14 h-14' : 'w-11 h-11'
      }`}>
        {/* Wood Texture Detail / Hairline Inner Ring */}
        <div className="absolute inset-1 rounded-full border border-[#2E2924] pointer-events-none" />

        {/* Custom Minimalist Vector SVG Chef Hat Icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F4B41A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`${isLarge ? 'w-7 h-7' : 'w-5 h-5'} -rotate-12 transition-transform group-hover:rotate-0 duration-300`}
        >
          {/* Chef Hat outline */}
          <path d="M6 13.8C4.5 13.5 3.5 12 3.8 10.3C4.1 8.8 5.5 7.8 7 8C7.3 6 9 4.5 11 4.5C12.5 4.5 13.8 5.4 14.5 6.7C15.3 6 16.5 5.8 17.5 6.3C18.8 7 19.4 8.5 19 9.8C20.2 10.5 20.6 12.1 20 13.4C19.5 14.5 18.3 15.1 17.1 14.8" />
          <path d="M6 14L6 18C6 19.1 6.9 20 8 20L16 20C17.1 20 18 19.1 18 18L18 14" />
          <path d="M6 16.5L18 16.5" />
        </svg>
      </div>

      {/* Brand Text Lockup */}
      <div className="flex flex-col justify-center relative">
        {/* Main Brand Name in Pacifico font angled -6deg */}
        <div className="relative inline-flex items-center">
          {/* Chef Hat tilted above the 'H' */}
          <svg
            viewBox="0 0 24 24"
            fill="#F4B41A"
            className={`absolute ${isLarge ? '-top-3 -left-2 w-5 h-5' : '-top-2.5 -left-1.5 w-4 h-4'} -rotate-12 pointer-events-none opacity-90`}
          >
            <path d="M6 13.8C4.5 13.5 3.5 12 3.8 10.3C4.1 8.8 5.5 7.8 7 8C7.3 6 9 4.5 11 4.5C12.5 4.5 13.8 5.4 14.5 6.7C15.3 6 16.5 5.8 17.5 6.3C18.8 7 19.4 8.5 19 9.8C20.2 10.5 20.6 12.1 20 13.4C19.5 14.5 18.3 15.1 17.1 14.8 M6 14L6 18C6 19.1 6.9 20 8 20L16 20C17.1 20 18 19.1 18 18L18 14 M6 16.5L18 16.5" stroke="#F4B41A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>

          <span
            className={`font-pacifico text-[#F4B41A] inline-block transform -rotate-6 group-hover:text-[#FFC83B] transition-colors leading-tight tracking-wide ${
              isLarge ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            #Haipanici
          </span>
        </div>

        {/* Subtitle 'author's kitchen' tucked beneath right side in Caveat font */}
        <span
          className={`font-caveat text-[#F4B41A]/90 font-bold tracking-widest text-right self-end -mt-1 group-hover:text-[#FFC83B] transition-colors ${
            isLarge ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'
          }`}
        >
          author's kitchen
        </span>
      </div>
    </button>
  );
};
