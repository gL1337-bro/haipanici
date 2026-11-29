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
    let rafId: number;
    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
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
          ? 'bg-[#0E0C0A]/95 backdrop-blur-md border-b border-[#26211C] py-3.5 shadow-2xl'
          : 'bg-[#0E0C0A]/70 backdrop-blur-sm border-b border-transparent py-5'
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
                  className={`relative py-1 text-sm font-medium tracking-wider uppercase transition-colors ${
                    isActive ? 'text-[#F5F1EB]' : 'text-[#A89F94] hover:text-[#F5F1EB]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F4B41A] rounded-full shadow-[0_0_10px_#F4B41A]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Language Toggle & CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <LanguageToggle
              currentLanguage={language}
              onLanguageChange={onLanguageChange}
            />

            <button
              onClick={() => handleNavClick('menu')}
              className="btn-shimmer flex items-center gap-2 px-5 py-2 rounded-full bg-[#181512] hover:bg-[#F4B41A] text-[#F5F1EB] hover:text-[#0E0C0A] border border-[#26211C] hover:border-[#F4B41A] font-semibold text-xs uppercase tracking-wider transition-all duration-300 transform hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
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
              className="p-2 rounded-xl bg-[#181512] border border-[#26211C] text-[#F5F1EB] hover:text-[#F4B41A] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#181512] border-b border-[#26211C] px-4 pt-4 pb-6 mt-3 space-y-4 shadow-2xl">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm font-medium tracking-wide uppercase transition-colors ${
                    isActive
                      ? 'bg-[#0E0C0A] text-[#F4B41A] border border-[#26211C]'
                      : 'text-[#A89F94] hover:text-[#F5F1EB] hover:bg-[#0E0C0A]/50'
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
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F4B41A] text-[#0E0C0A] font-bold text-xs uppercase tracking-wider shadow-lg"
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
