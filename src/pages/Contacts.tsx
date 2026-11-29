import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Language } from '../data/translations';
import type { Variants } from 'framer-motion';
import { translations } from '../data/translations';
import { Mail, Phone, MapPin, Clock, Check, Copy } from 'lucide-react';

interface ContactsProps {
  language: Language;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const Contacts: React.FC<ContactsProps> = ({ language }) => {
  const t = translations[language].contacts;
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const contactItems = [
    { 
      id: 'address',
      icon: MapPin, 
      label: t.addressTitle, 
      value: 'Strada Mihai Eminescu 42, Chișinău',
      copyValue: 'Strada Mihai Eminescu 42, Chisinau'
    },
    { 
      id: 'phone',
      icon: Phone, 
      label: t.phoneTitle, 
      value: '+373 60 123 456',
      copyValue: '+37360123456'
    },
    { 
      id: 'email',
      icon: Mail, 
      label: t.emailTitle, 
      value: 'kitchen@haipanici.md',
      copyValue: 'kitchen@haipanici.md'
    },
    { 
      id: 'hours',
      icon: Clock, 
      label: t.hoursTitle, 
      value: 'Luni - Duminică: 12:00 - 23:00',
      copyValue: '12:00 - 23:00'
    },
  ];

  return (
    <main className="pt-28 pb-24 min-h-screen bg-[#0E0C0A]">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-6 h-[1px] bg-[#F4B41A]" />
            <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
              GASTROBAR LOCATION
            </span>
            <span className="w-6 h-[1px] bg-[#F4B41A]" />
          </div>

          <h1 className="font-serif-editorial text-5xl sm:text-6xl font-bold text-[#F5F1EB] mb-4">
            {t.title}
          </h1>
          <p className="text-base sm:text-lg text-[#A89F94]">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Info Cards */}
          <motion.div
            className="lg:col-span-6 space-y-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {contactItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="flex items-center justify-between p-6 rounded-2xl bg-[#181512] border border-[#26211C] hover:border-[#F4B41A]/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0C0A] border border-[#26211C] flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#F4B41A]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#A89F94] mb-1">
                      {item.label}
                    </p>
                    <p className="text-[#F5F1EB] font-medium text-base">
                      {item.value}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(item.copyValue, item.id)}
                  className="p-2 rounded-lg bg-[#0E0C0A] border border-[#26211C] text-[#A89F94] hover:text-[#F4B41A] transition-colors cursor-pointer shrink-0 ml-2"
                  title="Copy"
                >
                  {copied === item.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </motion.div>
            ))}

            {/* Socials */}
            <div className="pt-2 flex items-center gap-3">
              <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-[#181512] border border-[#26211C] hover:border-[#F4B41A]/50 text-[#A89F94] hover:text-[#F4B41A] transition-all"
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
                  className="p-4 rounded-2xl bg-[#181512] border border-[#26211C] hover:border-[#F4B41A]/50 text-[#A89F94] hover:text-[#F4B41A] transition-all"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
          </motion.div>

          {/* Right: Map & Atmosphere preview */}
          <motion.div
            className="lg:col-span-6 h-[460px] rounded-3xl overflow-hidden bg-[#181512] border border-[#26211C] relative flex flex-col justify-between p-8"
            variants={itemVariants}
          >
            {/* Visual background image of restaurant entrance */}
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
                alt="Restaurant location preview"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/70 to-transparent" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4B41A]">
                CENTRUL ISTORIC • CHIȘINĂU
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="relative z-10 space-y-4">
              <div className="p-5 rounded-2xl bg-[#0E0C0A]/90 backdrop-blur-md border border-[#26211C]">
                <h3 className="font-serif-editorial text-2xl font-bold text-[#F5F1EB] mb-1">
                  #Haipanici Gastrobar & Josper Grill
                </h3>
                <p className="text-xs text-[#A89F94] leading-relaxed">
                  {t.mapSubtext}
                </p>
                <div className="mt-3 pt-3 border-t border-[#26211C] flex items-center justify-between text-xs font-mono">
                  <span className="text-[#A89F94]">Parcare dedicată:</span>
                  <span className="text-[#F4B41A]">Disponibilă</span>
                </div>
              </div>

              <a
                href="https://share.google/XvsbYp0EvXlTgmb53"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#0E0C0A] border border-[#26211C] hover:border-[#F4B41A] text-[#F5F1EB] hover:text-[#F4B41A] text-xs font-mono uppercase tracking-wider transition-all"
              >
                <MapPin className="w-4 h-4 text-[#F4B41A]" />
                <span>{language === 'ro' ? 'Deschide în Google Maps' : 'Открыть в Google Maps'}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};
