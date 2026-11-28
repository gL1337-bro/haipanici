import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { LanguageToggle } from './LanguageToggle';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { Menu, X, UtensilsCrossed } from 'lucide-react';

export type PageId = 'home' | 'menu' | 'concept' | 'contacts';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'menu', label: t.menu },
    { id: 'concept', label: t.concept },
    { id: 'contacts', label: t.contacts },
  ];

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#12100E]/95 backdrop-blur-md border-b border-[#2E2924] py-3 shadow-xl'
          : 'bg-[#12100E]/80 backdrop-blur-sm border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Brand Logo Lockup */}
          <Logo onClick={() => handleNavClick('home')} />

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#F5F1EB]' : 'text-[#A89F94] hover:text-[#F5F1EB]'
                  }`}
                >
                  {item.label}
                  {/* Active Pill Indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F4B41A] rounded-full shadow-[0_0_8px_#F4B41A]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Language Toggle & CTA Button */}
          <div className="hidden md:flex items-center gap-5">
            <LanguageToggle
              currentLanguage={language}
              onLanguageChange={onLanguageChange}
            />

            <button
              onClick={() => handleNavClick('menu')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4B41A] hover:bg-[#FFC83B] text-[#12100E] font-bold text-xs uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md shadow-[#F4B41A]/10"
            >
              <UtensilsCrossed className="w-4 h-4 text-[#12100E]" />
              <span>{t.seeMenu}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-3 md:hidden">
            <LanguageToggle
              currentLanguage={language}
              onLanguageChange={onLanguageChange}
            />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#1C1916] border border-[#2E2924] text-[#F5F1EB] hover:text-[#F4B41A] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1C1916] border-b border-[#2E2924] px-4 pt-4 pb-6 mt-3 space-y-4 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#12100E] text-[#F4B41A] border border-[#2E2924]'
                      : 'text-[#A89F94] hover:text-[#F5F1EB] hover:bg-[#12100E]/50'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <div className="w-2 h-2 rounded-full bg-[#F4B41A]" />}
                </button>
              );
            })}
          </nav>

          <div className="pt-2">
            <button
              onClick={() => handleNavClick('menu')}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F4B41A] text-[#12100E] font-bold text-sm uppercase tracking-wider shadow-lg"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t.seeMenu}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
