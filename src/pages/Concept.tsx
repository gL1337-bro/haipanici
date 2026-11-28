import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { Sparkles, Flame, Leaf, Award, Wine, ChefHat, FlameKindling, UtensilsCrossed, Building2 } from 'lucide-react';

interface ConceptProps {
  language: Language;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] as const 
    } 
  },
};

export const Concept: React.FC<ConceptProps> = ({ language }) => {
  const t = translations[language].concept;

  return (
    <main className="pt-28 pb-24 min-h-screen overflow-x-hidden">
      {/* Decorative accent lines - top */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F4B41A]/30 to-transparent pointer-events-none" />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-20 relative"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Decorative horizontal rule */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#F4B41A]" />
            <div className="w-2 h-2 rounded-full bg-[#F4B41A]" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#F4B41A]" />
          </div>
          <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1916] border border-[#2E2924] text-xs font-semibold uppercase tracking-widest text-[#F4B41A] mb-5"
            variants={itemVariants}
          >
            <Sparkles className="w-4 h-4" />
            {t.title}
          </motion.span>
          <motion.h1
            className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl font-bold text-[#F5F1EB] mb-6 leading-tight"
            variants={itemVariants}
          >
            {t.headline}
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl text-[#A89F94] leading-relaxed max-w-2xl mx-auto"
            variants={itemVariants}
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        {/* The Story — Editorial Asymmetric Layout */}
        <motion.div
          className="relative mb-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left column - Image spanning 7 cols on lg */}
            <motion.div
              className="lg:col-span-7 relative"
              variants={itemVariants}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#12100E]">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1200&auto=format&fit=crop"
                  alt="Chef preparing signature dish"
                  className="w-full h-full object-cover opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#12100E]/80 via-transparent to-transparent" />
                {/* Corner accent */}
                <div className="absolute bottom-6 left-6 flex items-center gap-2 px-4 py-2 bg-[#F5F1EB]/10 backdrop-blur-sm border border-[#F5F1EB]/20 rounded-full">
                  <FlameKindling className="w-4 h-4 text-[#F4B41A]" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F5F1EB]">Open Fire</span>
                </div>
              </div>
            </motion.div>

            {/* Right column - Text spanning 5 cols on lg, offset for editorial feel */}
            <motion.div
              className="lg:col-span-5 lg:col-start-8 lg:pt-16 space-y-6 pr-0"
              variants={itemVariants}
            >
              {/* Drop cap style heading */}
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F1EB] leading-tight">
                {t.storyTitle}
              </h2>
              
              <div className="space-y-4 text-base leading-relaxed">
                <p className="text-[#A89F94] leading-relaxed">
                  {t.storyP1}
                </p>
                <p className="text-[#A89F94] leading-relaxed">
                  {t.storyP2}
                </p>
                <p className="text-[#A89F94] leading-relaxed font-medium text-[#F5F1EB]/90">
                  {t.storyP3}
                </p>
              </div>

              {/* Quote highlight */}
              <div className="border-l-2 border-[#F4B41A] pl-6 py-2 my-4">
                <p className="font-serif-editorial text-lg sm:text-xl text-[#F5F1EB]/80 italic leading-relaxed">
                  "{t.quote}"
                </p>
                <p className="text-xs text-[#A89F94] mt-2">— {t.quoteAuthor}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Three Core Values - Enhanced Editorial Cards */}
        <motion.div
          className="mb-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center justify-between mb-12">
            <motion.h2
              className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F5F1EB]"
              variants={itemVariants}
            >
              {t.principlesTitle}
            </motion.h2>
            <div className="w-24 h-px bg-gradient-to-r from-[#F4B41A] to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Flame, title: t.p1Title, desc: t.p1Desc, accent: '#C84B31' },
              { icon: Leaf, title: t.p2Title, desc: t.p2Desc, accent: '#8FBC8F' },
              { icon: Award, title: t.p3Title, desc: t.p3Desc, accent: '#F4B41A' },
            ].map((principle, idx) => (
              <motion.div
                key={idx}
                className="relative group p-8 rounded-3xl bg-gradient-to-br from-[#1C1916] to-[#12100E] border border-[#2E2924] hover:border-[#F4B41A]/30 transition-all duration-500 overflow-hidden"
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: '0 30px 60px -15px rgba(0,0,0,0.6)' }}
              >
                {/* Subtle accent line at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(to right, transparent, ${principle.accent}, transparent)` }} />
                
                <div className="w-14 h-14 rounded-2xl bg-[#12100E] border border-[#2E2924] flex items-center justify-center mb-6 group-hover:border-current group-hover:bg-[#12100E]/80 transition-all duration-300" style={{ borderColor: principle.accent }}>
                  <principle.icon className="w-7 h-7" style={{ color: principle.accent }} />
                </div>
                
                {/* Number indicator */}
                <span className="absolute top-8 right-8 text-6xl font-bold font-serif-editorial opacity-5" style={{ color: principle.accent }}>
                  0{idx + 1}
                </span>
                
                <h3 className="text-xl font-bold text-[#F5F1EB] mb-3 relative z-10">
                  {principle.title}
                </h3>
                <p className="text-[#A89F94] leading-relaxed text-sm relative z-10">
                  {principle.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Josper Technology Section - Editorial Split Layout */}
        <motion.div
          className="relative mb-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text on left (6 cols), Image on right (6 cols) */}
            <motion.div
              className="lg:col-span-6 lg:pr-8 order-2 lg:order-1 space-y-6"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3 text-[#F4B41A] mb-2">
                <Flame className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Josper Technology</span>
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F1EB] leading-tight">
                {t.josperTitle}
              </h2>
              <div className="space-y-4 text-base leading-relaxed">
                <p className="text-[#A89F94]">
                  {t.josperP1}
                </p>
                <p className="text-[#A89F94]">
                  {t.josperP2}
                </p>
                <p className="text-[#A89F94] font-medium italic text-[#F5F1EB]/90 border-l-2 border-[#F4B41A] pl-4">
                  {t.josperP3}
                </p>
              </div>
              
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2E2924]">
                <div className="text-center">
                  <div className="font-serif-editorial text-3xl font-bold text-[#F4B41A]">350°C+</div>
                  <div className="text-xs text-[#A89F94] uppercase tracking-wider">Temperature</div>
                </div>
                <div className="text-center">
                  <div className="font-serif-editorial text-3xl font-bold text-[#F4B41A]">2×</div>
                  <div className="text-xs text-[#A89F94] uppercase tracking-wider">Faster Cooking</div>
                </div>
                <div className="text-center">
                  <div className="font-serif-editorial text-3xl font-bold text-[#F4B41A]">100%</div>
                  <div className="text-xs text-[#A89F94] uppercase tracking-wider">Juice Retention</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:col-span-6 order-1 lg:order-2 relative"
              variants={itemVariants}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#12100E]">
                <img
                  src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop"
                  alt="Josper grill in action"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12100E]/90 via-transparent to-transparent" />
                {/* Temperature badge */}
                <div className="absolute bottom-6 right-6 px-4 py-3 bg-[#F5F1EB]/10 backdrop-blur-sm border border-[#F5F1EB]/20 rounded-2xl">
                  <div className="font-serif-editorial text-2xl font-bold text-[#F4B41A]">350°C+</div>
                  <div className="text-xs text-[#A89F94] uppercase tracking-wider">Optimal Sear</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Atmosphere & Craft Section */}
        <motion.div
          className="mb-24"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image on left */}
            <motion.div
              className="relative aspect-square rounded-3xl overflow-hidden bg-[#12100E]"
              variants={itemVariants}
            >
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
                alt="Restaurant interior atmosphere"
                className="w-full h-full object-cover opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#12100E]/80 via-transparent to-transparent" />
              {/* Corner tag */}
              <div className="absolute top-6 right-6 px-4 py-2 bg-[#F4B41A]/20 backdrop-blur-sm border border-[#F4B41A]/30 rounded-full text-xs font-bold uppercase tracking-wider text-[#F4B41A]">
                Atmosphere
              </div>
            </motion.div>

            {/* Text on right */}
            <motion.div
              className="space-y-6 lg:pl-8"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3 text-[#F4B41A] mb-2">
                <Building2 className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-widest">Interior Design</span>
              </div>
              <h2 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#F5F1EB]">
                {t.atmosphere?.title || 'Atmosphere & Craft'}
              </h2>
              <p className="text-[#A89F94] leading-relaxed text-base">
                {t.atmosphere?.p1 || 'At #Haipanici, every detail reflects passion for urban gastronomy elevated to art. The minimalist design with charred wood accents creates an intimate and refined setting.'}
              </p>
              <p className="text-[#A89F94] leading-relaxed text-base">
                {t.atmosphere?.p2 || 'The open kitchen lets you witness the spectacle of flames and the mastery of our chefs while you enjoy our exclusive dishes.'}
              </p>
              
              {/* Feature highlights */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { icon: UtensilsCrossed, label: t.atmosphere?.feature1Label || 'Open Kitchen', desc: t.atmosphere?.feature1Desc || 'Watch our chefs craft each dish' },
                  { icon: Flame, label: t.atmosphere?.feature2Label || 'Wood-Fired', desc: t.atmosphere?.feature2Desc || 'Authentic charcoal flavor' },
                  { icon: Wine, label: t.atmosphere?.feature3Label || 'Wine Selection', desc: t.atmosphere?.feature3Desc || 'Curated natural wines' },
                  { icon: Award, label: t.atmosphere?.feature4Label || 'Signature Dishes', desc: t.atmosphere?.feature4Desc || 'Author recipes only' },
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-[#1C1916] border border-[#2E2924] hover:border-[#F4B41A]/30 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#12100E] border border-[#2E2924] flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-[#F4B41A]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#F5F1EB] text-sm">{feature.label}</div>
                      <div className="text-xs text-[#A89F94] mt-0.5">{feature.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Chef's Philosophy Quote Block */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="p-10 sm:p-14 lg:p-20 rounded-3xl bg-gradient-to-br from-[#1C1916] via-[#12100E] to-[#1C1916] border border-[#2E2924] relative overflow-hidden"
            variants={itemVariants}
          >
            {/* Decorative elements */}
            <div className="absolute top-6 left-6 w-24 h-24 border border-[#F4B41A]/20 rounded-full opacity-50" />
            <div className="absolute bottom-6 right-6 w-32 h-32 border border-[#F4B41A]/10 rounded-full opacity-30" />
            
            <div className="flex justify-center mb-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#F4B41A]/10 border border-[#F4B41A]/20 flex items-center justify-center">
                <ChefHat className="w-8 h-8 text-[#F4B41A]" />
              </div>
            </div>
            <blockquote className="font-serif-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F5F1EB] leading-snug mb-4 text-center relative z-10">
              "{t.quote}"
            </blockquote>
            <p className="text-[#A89F94] text-sm text-center relative z-10">— {t.quoteAuthor}</p>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
};