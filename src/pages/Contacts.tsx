import React from 'react';
import { motion } from 'framer-motion';
import type { Language } from '../data/translations';
import type { Variants } from 'framer-motion';
import { translations } from '../data/translations';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

interface ContactsProps {
  language: Language;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export const Contacts: React.FC<ContactsProps> = ({ language }) => {
  const t = translations[language].contacts;

  return (
    <main className="pt-28 pb-24 min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="font-serif-editorial text-5xl sm:text-6xl font-bold text-[#F5F1EB] mb-6">
            {t.title}
          </h1>
          <p className="text-lg text-[#A89F94]">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Info Cards */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { icon: MapPin, label: t.addressTitle, value: 'Strada Exemplului Nr. 1, Orașul Tău' },
              { icon: Phone, label: t.phoneTitle, value: '+40 700 000 000' },
              { icon: Mail, label: t.emailTitle, value: 'hello@haipanici.ro' },
              { icon: Clock, label: t.hoursTitle, value: 'Luni - Duminică: 12:00 - 23:00' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex items-start gap-5 p-6 rounded-2xl bg-[#1C1916] border border-[#2E2924]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#12100E] border border-[#2E2924] flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-[#F4B41A]" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A89F94] mb-1">
                    {item.label}
                  </p>
                  <p className="text-[#F5F1EB] font-medium text-lg">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Socials */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-4"
            >
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#1C1916] border border-[#2E2924] hover:bg-[#F4B41A] hover:text-[#12100E] text-[#A89F94] transition-all"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-3.584-.07-4.849-.149-3.225-1.664-4.771-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#1C1916] border border-[#2E2924] hover:bg-[#F4B41A] hover:text-[#12100E] text-[#A89F94] transition-all"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Embed Placeholder (Map/Reservation) */}
          <motion.div
            className="h-[500px] lg:h-full w-full rounded-3xl overflow-hidden bg-[#1C1916] border border-[#2E2924] relative"
            variants={itemVariants}
          >
            <div className="absolute inset-0 bg-[#12100E]/50 flex items-center justify-center flex-col p-8 text-center">
              <MapPin className="w-16 h-16 text-[#2E2924] mb-6" />
              <h3 className="font-serif-editorial text-2xl font-bold text-[#F5F1EB] mb-2">
                {t.mapPlaceholder}
              </h3>
              <p className="text-[#A89F94] max-w-sm">
                {t.mapSubtext}
              </p>
            </div>
            {/* Real map integration goes here */}
          </motion.div>
        </div>
      </section>
    </main>
  );
};
