import React from 'react';
import type { Language } from '../data/translations';

interface LanguageToggleProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  return (
    <div className="relative inline-flex items-center p-1 rounded-full bg-[#1C1916] border border-[#2E2924] shadow-inner select-none">
      <button
        onClick={() => onLanguageChange('ro')}
        className={`relative z-10 px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 ${
          currentLanguage === 'ro'
            ? 'bg-[#F4B41A] text-[#12100E] shadow-sm'
            : 'text-[#A89F94] hover:text-[#F5F1EB]'
        }`}
        aria-label="Schimbă în Limba Română"
      >
        RO
      </button>
      <span className="text-[#2E2924] text-xs px-0.5 select-none">|</span>
      <button
        onClick={() => onLanguageChange('ru')}
        className={`relative z-10 px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 ${
          currentLanguage === 'ru'
            ? 'bg-[#F4B41A] text-[#12100E] shadow-sm'
            : 'text-[#A89F94] hover:text-[#F5F1EB]'
        }`}
        aria-label="Переключить на Русский язык"
      >
        RU
      </button>
    </div>
  );
};
