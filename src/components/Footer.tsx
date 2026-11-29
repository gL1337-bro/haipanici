import React from 'react';
import { Logo } from './Logo';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import type { PageId } from './Header';
import { MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const t = translations[language].footer;
  const navT = translations[language].nav;

  return (
    <footer className="bg-[#0E0C0A] border-t border-[#26211C] text-[#A89F94] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-[#26211C]">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <Logo onClick={() => onNavigate('home')} />
            <p className="text-sm text-[#A89F94] leading-relaxed">
              {t.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F1EB] mb-4 font-mono">
              {t.navigation}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#F4B41A] transition-colors cursor-pointer">
                  {navT.home}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('menu')} className="hover:text-[#F4B41A] transition-colors cursor-pointer">
                  {navT.menu}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('concept')} className="hover:text-[#F4B41A] transition-colors cursor-pointer">
                  {navT.concept}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contacts')} className="hover:text-[#F4B41A] transition-colors cursor-pointer">
                  {navT.contacts}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F1EB] mb-4 font-mono">
              {t.contactUs}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F4B41A] shrink-0" />
                <span>Strada Mihai Eminescu 42, Chișinău</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F4B41A] shrink-0" />
                <span>+373 60 123 456</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F4B41A] shrink-0" />
                <span>kitchen@haipanici.md</span>
              </li>
            </ul>
          </div>

          {/* Socials & Hours */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F1EB] mb-4 font-mono">
              {t.hours}
            </h4>
            <p className="text-sm text-[#A89F94] mb-6">
              Luni - Duminică<br />
              12:00 - 23:00 (Josper Grill non-stop)
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#181512] border border-[#26211C] text-[#A89F94] hover:text-[#F4B41A] hover:border-[#F4B41A]/40 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#181512] border border-[#26211C] text-[#A89F94] hover:text-[#F4B41A] hover:border-[#F4B41A]/40 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A89F94]">
          <p>{t.rights}</p>
          <p className="mt-2 sm:mt-0 font-mono text-[#A89F94]/70">
            #HAIPANICI • GASTROBAR & AUTHOR'S KITCHEN
          </p>
        </div>
      </div>
    </footer>
  );
};
