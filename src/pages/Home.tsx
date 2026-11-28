import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { dishes } from '../data/dishes';
import type { Dish } from '../data/dishes';
import { DishQuickViewModal } from '../components/DishQuickViewModal';
import { ArrowRight, Sparkles, Flame, Leaf, UtensilsCrossed, ChevronRight } from 'lucide-react';
import type { PageId } from '../components/Header';

interface HomeProps {
  language: Language;
  onNavigate: (page: PageId) => void;
  selectedDish: Dish | null;
  onDishSelect: (dish: Dish | null) => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const cardVariants: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export const Home: React.FC<HomeProps> = ({
  language,
  onNavigate,
  selectedDish,
  onDishSelect,
}) => {
  const t = translations[language];
  const signatureDishes = dishes.filter((d) => d.isSignature);

  const heroContent = {
    ro: {
      tagline: t.hero.tagline,
      headline: t.hero.headline,
      subtitle: t.hero.subtitle,
      badge: t.hero.badgeText,
      seeMenu: t.hero.seeMenu,
      bookTable: t.hero.bookTable,
    },
    ru: {
      tagline: t.hero.tagline,
      headline: t.hero.headline,
      subtitle: t.hero.subtitle,
      badge: t.hero.badgeText,
      seeMenu: t.hero.seeMenu,
      bookTable: t.hero.bookTable,
    },
  }[language];

  return (
    <>
      <main className="pt-20 pb-16 min-h-screen">
        {/* Hero Section - Asymmetric Split Layout */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[85vh]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Left Column: Editorial Content */}
            <motion.div variants={itemVariants} className="z-10">
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1916] border border-[#2E2924] text-xs font-semibold uppercase tracking-widest text-[#F4B41A] mb-8"
                variants={itemVariants}
              >
                <Sparkles className="w-4 h-4" />
                {heroContent.tagline}
              </motion.span>

              <motion.h1
                className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-[#F5F1EB] mb-6"
                variants={itemVariants}
              >
                {heroContent.headline}
              </motion.h1>

              <motion.p
                className="text-lg sm:text-xl text-[#A89F94] leading-relaxed max-w-xl mb-8"
                variants={itemVariants}
              >
                {heroContent.subtitle}
              </motion.p>

              <motion.div
                className="flex items-center gap-4 px-4 py-3 rounded-full bg-[#1C1916] border border-[#2E2924] max-w-xs text-sm text-[#A89F94]"
                variants={itemVariants}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F4B41A] to-[#FFC83B] flex items-center justify-center" />
                <span>{heroContent.badge}</span>
              </motion.div>
            </motion.div>

            {/* Right Column: Dramatic Food Photo */}
            <motion.div
              className="relative"
              variants={itemVariants}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#12100E]">
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600&auto=format&fit=crop"
                  alt="#Haipanici Signature Burger & Grilled Steak"
                  className="w-full h-full object-cover object-center opacity-95"
                />
                {/* Gradient overlay for seamless blend */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#12100E] h-32 bottom-0" />
                {/* Subtle border accent */}
                <div className="absolute inset-0 border border-[#2E2924] pointer-events-none" />
              </div>

              {/* Floating accent element */}
              <motion.div
                className="absolute -bottom-6 -right-6 lg:-bottom-10 lg:-right-10 px-6 py-4 bg-[#1C1916] border border-[#2E2924] rounded-2xl shadow-2xl"
                initial={{ opacity: 0, x: 50, y: 50 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.7 }}
              >
                <div className="flex items-center gap-3 text-[#F5F1EB]">
                  <div className="p-3 rounded-xl bg-[#F4B41A]/10">
                    <Flame className="w-6 h-6 text-[#F4B41A]" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.hero.tagline}</p>
                    <p className="text-xs text-[#A89F94]">{heroContent.badge}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Signature Dishes Preview */}
        <section className="py-20 bg-[#1C1916]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1916] border border-[#2E2924] text-xs font-semibold uppercase tracking-widest text-[#F4B41A] mb-5"
                variants={itemVariants}
              >
                <Sparkles className="w-4 h-4" />
                {t.signature.title}
              </motion.span>
              <motion.h2
                className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#F5F1EB] mb-4"
                variants={itemVariants}
              >
                {t.signature.title}
              </motion.h2>
              <motion.p
                className="text-lg text-[#A89F94] max-w-2xl mx-auto"
                variants={itemVariants}
              >
                {t.signature.subtitle}
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {signatureDishes.map((dish, index) => (
                <motion.article
                  key={dish.id}
                  variants={cardVariants}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, boxShadow: '0 30px 60px -15px rgba(0,0,0,0.4)' }}
                  className="group relative bg-[#1C1916] border border-[#2E2924] rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#F4B41A]/50 cursor-pointer"
                  onClick={() => onDishSelect(dish)}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.title[language]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1916] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {dish.badge && (
                      <div className="absolute top-3 left-3 z-10">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            dish.badge === 'hit'
                              ? 'bg-[#C84B31] text-white'
                              : dish.badge === 'chefsChoice'
                              ? 'bg-[#F4B41A] text-[#12100E]'
                              : 'bg-[#C84B31]/90 text-white'
                          }`}
                        >
                          <Sparkles className="w-3 h-3" />
                          {translations[language].badges[dish.badge]}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        className="px-4 py-2 rounded-full bg-[#F4B41A] text-[#12100E] font-bold text-xs uppercase tracking-wider hover:bg-[#FFC83B] transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDishSelect(dish);
                        }}
                      >
                        {t.signature.quickView}
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="font-serif-editorial text-lg font-bold text-[#F5F1EB] group-hover:text-[#F4B41A] transition-colors">
                      {dish.title[language]}
                    </h3>
                    <p className="text-sm text-[#A89F94] line-clamp-2">
                      {dish.description[language]}
                    </p>
                    <div className="flex items-center justify-between pt-2 border-t border-[#2E2924]">
                      <span className="text-xs font-mono text-[#A89F94]">
                        {dish.weight} {dish.unit || t.menu.weightUnit}
                      </span>
                      <span className="text-lg font-bold text-[#FFC83B]">
                        {dish.price} <span className="text-sm font-normal text-[#A89F94]">{t.menu.currency}</span>
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <motion.div
              className="text-center mt-12"
              variants={itemVariants}
            >
              <motion.button
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-[#2E2924] hover:border-[#F4B41A] text-[#A89F94] hover:text-[#F5F1EB] font-semibold text-sm uppercase tracking-wider transition-all duration-300"
                whileHover={{ borderColor: '#F4B41A' }}
                whileTap={{ scale: 0.98 }}
              >
                {t.signature.viewAll}
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>
        </section>

        {/* Gastrobar Philosophy Strip */}
        <section className="py-20 border-y border-[#2E2924]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1916] border border-[#2E2924] text-xs font-semibold uppercase tracking-widest text-[#F4B41A] mb-5"
                variants={itemVariants}
              >
                <Leaf className="w-4 h-4" />
                {t.philosophy.title}
              </motion.span>
              <motion.h2
                className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#F5F1EB]"
                variants={itemVariants}
              >
                {t.philosophy.title}
              </motion.h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {[
                { icon: UtensilsCrossed, title: t.philosophy.item1Title, desc: t.philosophy.item1Desc },
                { icon: Flame, title: t.philosophy.item2Title, desc: t.philosophy.item2Desc },
                { icon: Leaf, title: t.philosophy.item3Title, desc: t.philosophy.item3Desc },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex flex-col items-center text-center p-8"
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-[#1C1916] border border-[#2E2924] flex items-center justify-center mb-4">
                      <item.icon className="w-8 h-8 text-[#F4B41A]" />
                    </div>
                  </div>
                  <h3 className="font-serif-editorial text-xl font-bold text-[#F5F1EB] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#A89F94] leading-relaxed">
                    {item.desc}
                  </p>
                  {/* Hairline dividers between items */}
                  {index < 2 && (
                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-3/4 bg-gradient-to-b from-transparent via-[#2E2924] to-transparent" />
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Atmosphere & Craft Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Left: Visual */}
              <motion.div
                className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#12100E]"
                variants={itemVariants}
              >
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop"
                  alt="#Haipanici Interior Atmosphere"
                  className="w-full h-full object-cover opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#12100E]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#1C1916]/90 backdrop-blur-sm border border-[#2E2924] rounded-xl">
                  <p className="text-sm text-[#A89F94] font-mono uppercase tracking-wider mb-1">
                    {t.atmosphere.title}
                  </p>
                  <p className="font-serif-editorial text-xl font-bold text-[#F5F1EB]">
                    {t.atmosphere.heading}
                  </p>
                </div>
              </motion.div>

              {/* Right: Storytelling */}
              <motion.div
                className="space-y-6 pr-4 lg:pr-0"
                variants={itemVariants}
              >
                <motion.span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1916] border border-[#2E2924] text-xs font-semibold uppercase tracking-widest text-[#F4B41A]"
                  variants={itemVariants}
                >
                  <Sparkles className="w-4 h-4" />
                  {t.atmosphere.title}
                </motion.span>

                <motion.h2
                  className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#F5F1EB] leading-tight"
                  variants={itemVariants}
                >
                  {t.atmosphere.heading}
                </motion.h2>

                <motion.p
                  className="text-lg text-[#A89F94] leading-relaxed"
                  variants={itemVariants}
                >
                  {t.atmosphere.p1}
                </motion.p>

                <motion.p
                  className="text-lg text-[#A89F94] leading-relaxed"
                  variants={itemVariants}
                >
                  {t.atmosphere.p2}
                </motion.p>

                <motion.button
                  onClick={() => onNavigate('menu')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F4B41A] hover:bg-[#FFC83B] text-[#12100E] font-bold text-sm uppercase tracking-wider transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-[#F4B41A]/20 mt-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variants={itemVariants}
                >
                  {t.atmosphere.cta}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Quick View Modal */}
      <DishQuickViewModal
        dish={selectedDish}
        language={language}
        onClose={() => onDishSelect(null)}
      />
    </>
  );
};