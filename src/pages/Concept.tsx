import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { Flame, Leaf, Award, UtensilsCrossed } from 'lucide-react';
import type { PageId } from '../components/Header';

interface ConceptProps {
  language: Language;
  onNavigate?: (page: PageId) => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } },
};

export const Concept: React.FC<ConceptProps> = ({ language, onNavigate }) => {
  const t = translations[language].concept;

  return (
    <main className="pt-28 pb-24 min-h-screen bg-[#0E0C0A] overflow-x-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative mb-24">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Clean Editorial Eyebrow */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#F4B41A]" />
            <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
              MANIFESTUL CULINAR #HAIPANICI
            </span>
            <span className="w-6 h-[1px] bg-[#F4B41A]" />
          </div>

          <h1 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl font-bold text-[#F5F1EB] mb-6 leading-[1.08]">
            {t.headline}
          </h1>
          <p className="text-base sm:text-lg text-[#A89F94] leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Story Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-28">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#181512] border border-[#26211C]">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1200&auto=format&fit=crop"
                alt="Josper grill signature cuts"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-6 left-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E0C0A]/85 backdrop-blur-md border border-[#26211C] text-[11px] font-mono text-[#F4B41A]">
                <Flame className="w-3.5 h-3.5" />
                <span>OAK CHARCOAL FIRE</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[1px] bg-[#F4B41A]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4B41A]">
                CAPITOLUL I / FILOSOFIE
              </span>
            </div>

            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F5F1EB] leading-tight">
              {t.storyTitle}
            </h2>

            <div className="space-y-4 text-sm text-[#A89F94] leading-relaxed">
              <p>{t.storyP1}</p>
              <p>{t.storyP2}</p>
              <p className="font-medium text-[#F5F1EB]/90">{t.storyP3}</p>
            </div>

            <div className="border-l-2 border-[#F4B41A] pl-5 py-2 my-4">
              <p className="font-serif-editorial text-lg text-[#F5F1EB] italic leading-relaxed">
                "{t.quote}"
              </p>
              <p className="text-xs text-[#A89F94] mt-1.5 font-mono">— {t.quoteAuthor}</p>
            </div>
          </div>
        </div>

        {/* 3 Core Principles */}
        <div className="mb-28">
          <div className="flex items-center justify-between mb-10 pb-4 border-b border-[#26211C]">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4B41A] block mb-1">
                CAPITOLUL II
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F5F1EB]">
                {t.principlesTitle}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Flame, title: t.p1Title, desc: t.p1Desc, num: '01' },
              { icon: Leaf, title: t.p2Title, desc: t.p2Desc, num: '02' },
              { icon: Award, title: t.p3Title, desc: t.p3Desc, num: '03' },
            ].map((principle, idx) => (
              <div
                key={idx}
                className="relative p-8 rounded-3xl bg-[#181512] border border-[#26211C] hover:border-[#F4B41A]/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#0E0C0A] border border-[#26211C] flex items-center justify-center">
                    <principle.icon className="w-6 h-6 text-[#F4B41A]" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-[#26211C] group-hover:text-[#F4B41A]/30 transition-colors">
                    {principle.num}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#F5F1EB] mb-2 font-serif-editorial">
                  {principle.title}
                </h3>
                <p className="text-xs text-[#A89F94] leading-relaxed">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Josper Technology Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-28">
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="flex items-center gap-3">
              <span className="w-5 h-[1px] bg-[#F4B41A]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4B41A]">
                CAPITOLUL III / TEHNOLOGIE
              </span>
            </div>

            <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F5F1EB] leading-tight">
              {t.josperTitle}
            </h2>

            <div className="space-y-3 text-sm text-[#A89F94] leading-relaxed">
              <p>{t.josperP1}</p>
              <p>{t.josperP2}</p>
              <p className="italic text-[#F5F1EB]/90 border-l-2 border-[#F4B41A] pl-4">
                {t.josperP3}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#26211C]">
              <div>
                <div className="font-serif-editorial text-3xl font-bold text-[#F4B41A]">350°C+</div>
                <div className="text-[10px] font-mono text-[#A89F94] uppercase tracking-wider mt-0.5">Temperatură</div>
              </div>
              <div>
                <div className="font-serif-editorial text-3xl font-bold text-[#F4B41A]">2×</div>
                <div className="text-[10px] font-mono text-[#A89F94] uppercase tracking-wider mt-0.5">Viteză de gătire</div>
              </div>
              <div>
                <div className="font-serif-editorial text-3xl font-bold text-[#F4B41A]">100%</div>
                <div className="text-[10px] font-mono text-[#A89F94] uppercase tracking-wider mt-0.5">Retenție sucuri</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#181512] border border-[#26211C]">
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop"
                alt="Josper charcoal oven"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-6 right-6 px-4 py-2.5 rounded-2xl bg-[#0E0C0A]/90 backdrop-blur-md border border-[#26211C] text-right">
                <div className="font-serif-editorial text-2xl font-bold text-[#F4B41A]">350°C</div>
                <div className="text-[10px] font-mono text-[#A89F94] uppercase tracking-wider">Flacără Vie</div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Quote Card with Reservation CTA */}
        <div className="p-10 sm:p-14 rounded-3xl bg-[#181512] border border-[#26211C] text-center relative overflow-hidden">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#0E0C0A] border border-[#26211C] flex items-center justify-center mb-6">
            <Flame className="w-7 h-7 text-[#F4B41A]" />
          </div>
          <blockquote className="font-serif-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F1EB] leading-snug mb-3 max-w-3xl mx-auto">
            "{t.quote}"
          </blockquote>
          <p className="text-xs font-mono text-[#A89F94] uppercase tracking-widest mb-8">
            — {t.quoteAuthor}
          </p>

          {onNavigate && (
            <div className="flex justify-center">
              <button
                onClick={() => onNavigate('menu')}
                className="btn-shimmer flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#F4B41A] text-[#0E0C0A] font-bold text-xs uppercase tracking-wider cursor-pointer shadow-lg shadow-[#F4B41A]/20"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>{language === 'ro' ? 'Vezi Meniul' : 'Смотреть Меню'}</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
