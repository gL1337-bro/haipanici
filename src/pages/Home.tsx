import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { dishes } from '../data/dishes';
import type { Dish } from '../data/dishes';
import { DishQuickViewModal } from '../components/DishQuickViewModal';
import { 
  ArrowRight, 
  Flame, 
  Leaf, 
  UtensilsCrossed, 
  ChevronRight, 
  Clock, 
  Check, 
  CookingPot
} from 'lucide-react';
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
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const cardVariants: Variants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export const Home: React.FC<HomeProps> = ({
  language,
  onNavigate,
  selectedDish,
  onDishSelect,
}) => {
  const t = translations[language];
  const [selectedCraftTab, setSelectedCraftTab] = useState<number>(0);
  const [signatureCategory, setSignatureCategory] = useState<'all' | 'burgers' | 'grill'>('all');

  const signatureDishes = dishes.filter(
    (d) => d.isSignature && (signatureCategory === 'all' || d.category === signatureCategory)
  );

  const craftExperience = {
    ro: [
      {
        id: 'sear',
        tag: '350°C • JAR DE STEJAR',
        title: 'Sigilare instantanee în cuptorul Josper',
        desc: 'La 350°C, reacția Maillard caramelizează exteriorul cărnii în câteva secunde, reținând toate sucurile naturale la interior fără a usca fibra musculară.',
        details: ['Carne Black Angus Prime', 'Cărbune de stejar ecologic', 'Crustă crocantă caramelizată'],
        stat: '350°C',
        statLabel: 'Temperatură cuptor',
        icon: Flame,
      },
      {
        id: 'smoke',
        tag: '110°C • AFUMARE LENTĂ',
        title: '6 ore de afumare lentă pentru coastele BBQ',
        desc: 'Coastele de porc sunt marinate uscat cu 14 condimente artizanale și afumate la fum rece de lemn dulce pentru a se desprinde de pe os la o simplă atingere.',
        details: ['Glazură pe bază de Bourbon & Miere', 'Texas Dry Rub artizanal', 'Macerare 24 de ore'],
        stat: '6 ORE',
        statLabel: 'Timp de afumare',
        icon: Clock,
      },
      {
        id: 'aging',
        tag: '28 ZILE • MATURARE USCATĂ',
        title: 'Maturare proprie & Brioche proaspătă',
        desc: 'Controlăm umiditatea și temperatura în camera de maturare proprie. Fiecare burger este montat exclusiv pe chifle brioche coapte în laboratorul nostru în fiecare dimineață.',
        details: ['Dry-Aging 28 de zile', 'Unt artizanal 82.5%', 'Sosuri preparate de la zero'],
        stat: '28 ZILE',
        statLabel: 'Maturare Angus',
        icon: CookingPot,
      },
    ],
    ru: [
      {
        id: 'sear',
        tag: '350°C • ДУБОВЫЕ УГЛИ',
        title: 'Мгновенное запечатывание в печи Josper',
        desc: 'При температуре свыше 350°C реакция Майяра мгновенно карамелизует поверхность стейка, сохраняя все мясные соки внутри без потери текстуры.',
        details: ['Говядина Black Angus Prime', 'Экологичный дубовый уголь', 'Хрустящая корочка'],
        stat: '350°C',
        statLabel: 'Температура печи',
        icon: Flame,
      },
      {
        id: 'smoke',
        tag: '110°C • МЕДЛЕННОЕ КОПЧЕНИЕ',
        title: '6 часов бережного копчения для BBQ ребрышек',
        desc: 'Свиные ребра маринуются с 14 авторскими специями и томятся на медленном древесном дыму, пока мясо буквально не тает во рту.',
        details: ['Глазурь на бурбоне и диком меде', 'Крафтовый Texas Dry Rub', '24 часа маринования'],
        stat: '6 ЧАСОВ',
        statLabel: 'Время копчения',
        icon: Clock,
      },
      {
        id: 'aging',
        tag: '28 ДНЕЙ • СУХОЕ СОЗРЕВАНИЕ',
        title: 'Собственная выдержка и утренняя бриошь',
        desc: 'Специальная камера сухого созревания мяса. Булочки бриошь на фермерском масле выпекаются в собственной пекарне каждое утро к открытию.',
        details: ['Dry-Aging 28 дней', 'Сливочное масло 82.5%', 'Соусы без консервантов с нуля'],
        stat: '28 ДНЕЙ',
        statLabel: 'Выдержка Angus',
        icon: CookingPot,
      },
    ],
  }[language];

  const tickerItems = [
    'JOSPER OVEN 350°C',
    'DRY-AGED BLACK ANGUS',
    'CRAFT BURGERS',
    '6-HOUR SMOKED RIBS',
    'HANDCRAFTED BRIOCHE',
    'NATURAL WINES',
    'ZERO COMPROMISES',
    'OPEN WOOD FIRE',
    'AUTHOR RECIPES',
  ];

  return (
    <>
      <main className="pt-24 pb-20 min-h-screen">
        {/* Hero Section */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 lg:mb-28">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[82vh]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Left Column: Editorial Headline & Content */}
            <motion.div variants={itemVariants} className="lg:col-span-7 z-10">
              {/* Clean Editorial Eyebrow (No pill!) */}
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-[#F4B41A]" />
                <span className="text-xs font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
                  EST. 2026 • GASTROBAR & GRILL
                </span>
              </div>

              {/* Dramatic Title */}
              <h1 className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight text-[#F5F1EB] mb-6">
                {language === 'ro' ? (
                  <>
                    Bucătărie de autor <br />
                    <span className="italic font-normal text-[#F4B41A]">fără compromisuri.</span>
                  </>
                ) : (
                  <>
                    Авторская кухня <br />
                    <span className="italic font-normal text-[#F4B41A]">без компромиссов.</span>
                  </>
                )}
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl text-[#A89F94] leading-relaxed max-w-xl mb-10 font-normal">
                {t.hero.subtitle}
              </p>

              {/* Action CTA */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <button
                  onClick={() => onNavigate('menu')}
                  className="btn-shimmer flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#F4B41A] hover:bg-[#FFC83B] text-[#0E0C0A] font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-xl shadow-[#F4B41A]/20 transform hover:scale-[1.02] active:scale-98 cursor-pointer"
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#0E0C0A]" />
                  <span>{t.hero.seeMenu}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Column: Multi-Layered Visual Composition */}
            <motion.div variants={itemVariants} className="lg:col-span-5 relative">
              {/* Warm Ambient Ember Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#F4B41A]/15 via-[#C84B31]/10 to-transparent rounded-3xl blur-3xl -z-10 pointer-events-none" />

              <div className="relative rounded-3xl overflow-hidden bg-[#181512] border border-[#26211C] shadow-2xl group">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1600&auto=format&fit=crop"
                    alt="#Haipanici Signature Truffle Smash & Steak"
                    className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>

                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-transparent to-transparent opacity-80" />

                {/* Bottom Floating Craft Stamp */}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Infinite Gastronomic Ribbon / Marquee */}
        <section className="py-5 bg-[#181512] border-y border-[#26211C] overflow-hidden select-none">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-xs font-mono tracking-[0.25em] text-[#A89F94] uppercase">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span className="hover:text-[#F4B41A] transition-colors">{item}</span>
                <span className="text-[#F4B41A] text-[10px]">✦</span>
              </span>
            ))}
          </div>
        </section>

        {/* Signature Dishes Section */}
        <section className="py-24 bg-[#0E0C0A] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Clean Section Header (No pill plaque!) */}
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-6 h-[1px] bg-[#F4B41A]" />
                <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
                  {language === 'ro' ? '01 / REȚETE DE AUTOR' : '01 / АВТОРСКИЕ РЕЦЕПТЫ'}
                </span>
                <span className="w-6 h-[1px] bg-[#F4B41A]" />
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F1EB] tracking-tight mb-4">
                {t.signature.title}
              </h2>
              <p className="text-base sm:text-lg text-[#A89F94] leading-relaxed">
                {t.signature.subtitle}
              </p>

              {/* Quick Filter Switcher */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {[
                  { id: 'all' as const, label: language === 'ro' ? 'Toate semnăturile' : 'Все позиции' },
                  { id: 'burgers' as const, label: language === 'ro' ? 'Burgeri' : 'Бургеры' },
                  { id: 'grill' as const, label: language === 'ro' ? 'Steak & Josper' : 'Стейки и гриль' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSignatureCategory(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      signatureCategory === tab.id
                        ? 'bg-[#F4B41A] text-[#0E0C0A] font-bold shadow-md shadow-[#F4B41A]/20'
                        : 'bg-[#181512] text-[#A89F94] border border-[#26211C] hover:text-[#F5F1EB] hover:border-[#F4B41A]/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Dishes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {signatureDishes.map((dish, index) => (
                <motion.article
                  key={dish.id}
                  variants={cardVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-[#181512] border border-[#26211C] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#F4B41A]/50 cursor-pointer flex flex-col justify-between"
                  onClick={() => onDishSelect(dish)}
                >
                  <div>
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#0E0C0A]">
                      <img
                        src={dish.image}
                        alt={dish.title[language]}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#181512] via-transparent to-transparent opacity-40 group-hover:opacity-70 transition-opacity" />

                      {/* Clean Glass Craft Tag */}
                      {dish.badge && (
                        <div className="absolute top-3 left-3 z-10">
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.18em] font-semibold bg-[#0E0C0A]/85 backdrop-blur-md text-[#F4B41A] border border-[#F4B41A]/30">
                            {translations[language].badges[dish.badge]}
                          </span>
                        </div>
                      )}

                      {/* Hover Overlay Button */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0E0C0A]/40 backdrop-blur-[2px]">
                        <span className="px-4 py-2 rounded-full bg-[#F4B41A] text-[#0E0C0A] font-bold text-xs uppercase tracking-wider shadow-lg">
                          {t.signature.quickView}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-mono text-[#A89F94]">
                        <span className="uppercase text-[#F4B41A] font-semibold">{dish.category}</span>
                        <span>{dish.weight} {dish.unit || t.menu.weightUnit}</span>
                      </div>

                      <h3 className="font-serif-editorial text-xl font-bold text-[#F5F1EB] group-hover:text-[#F4B41A] transition-colors leading-snug">
                        {dish.title[language]}
                      </h3>

                      <p className="text-xs text-[#A89F94] line-clamp-2 leading-relaxed">
                        {dish.description[language]}
                      </p>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="p-5 pt-3 border-t border-[#26211C] flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-[#F4B41A] font-mono">
                        {dish.price}
                      </span>
                      <span className="text-xs text-[#A89F94] ml-1 font-sans">{t.menu.currency}</span>
                    </div>

                    <span className="text-xs font-mono text-[#A89F94] group-hover:text-[#F5F1EB] flex items-center gap-1 transition-colors">
                      {language === 'ro' ? 'Detalii' : 'Подробнее'}
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* View Full Menu CTA */}
            <div className="text-center mt-14">
              <button
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#26211C] hover:border-[#F4B41A] bg-[#181512] hover:bg-[#181512]/80 text-[#F5F1EB] font-semibold text-xs uppercase tracking-wider transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
              >
                <span>{t.signature.viewAll}</span>
                <ChevronRight className="w-4 h-4 text-[#F4B41A]" />
              </button>
            </div>
          </div>
        </section>

        {/* The Josper Experience / Foc & Jar (Interactive Sensory Showcase) */}
        <section className="py-24 bg-[#181512] border-y border-[#26211C] relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Interactive Selector */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-6 h-[1px] bg-[#F4B41A]" />
                    <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
                      SECRETUL GUSTULUI #HAIPANICI
                    </span>
                  </div>
                  <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#F5F1EB] leading-tight">
                    {language === 'ro' ? 'Arta focului viu & Cuptorul Josper' : 'Искусство живого огня и печь Josper'}
                  </h2>
                </div>

                {/* Tabs */}
                <div className="space-y-3 pt-2">
                  {craftExperience.map((item, idx) => {
                    const isSelected = selectedCraftTab === idx;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedCraftTab(idx)}
                        className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                          isSelected
                            ? 'bg-[#0E0C0A] border-[#F4B41A] shadow-lg shadow-[#F4B41A]/5'
                            : 'bg-[#0E0C0A]/40 border-[#26211C] hover:border-[#F4B41A]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#F4B41A] font-semibold">
                            {item.tag}
                          </span>
                          <span className="text-xs font-mono text-[#A89F94]">0{idx + 1}</span>
                        </div>
                        <h4 className="text-base font-bold text-[#F5F1EB] mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#A89F94] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Visual Craft Spotlight */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden bg-[#0E0C0A] border border-[#26211C] p-8 sm:p-10">
                  <div className="flex items-center justify-between border-b border-[#26211C] pb-6 mb-6">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-[#A89F94]">
                        {craftExperience[selectedCraftTab].statLabel}
                      </p>
                      <div className="font-serif-editorial text-5xl sm:text-6xl font-bold text-[#F4B41A] mt-1">
                        {craftExperience[selectedCraftTab].stat}
                      </div>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-[#181512] border border-[#26211C] flex items-center justify-center">
                      <Flame className="w-8 h-8 text-[#F4B41A]" />
                    </div>
                  </div>

                  <h3 className="font-serif-editorial text-2xl font-bold text-[#F5F1EB] mb-4">
                    {craftExperience[selectedCraftTab].title}
                  </h3>
                  <p className="text-sm text-[#A89F94] leading-relaxed mb-6">
                    {craftExperience[selectedCraftTab].desc}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-[#26211C]">
                    <p className="text-xs font-mono uppercase tracking-wider text-[#F5F1EB]">
                      {language === 'ro' ? 'Standarde garantate:' : 'Гарантия стандартов:'}
                    </p>
                    {craftExperience[selectedCraftTab].details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs text-[#A89F94]">
                        <Check className="w-4 h-4 text-[#F4B41A] shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gastrobar Philosophy Section */}
        <section className="py-24 bg-[#0E0C0A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-6 h-[1px] bg-[#F4B41A]" />
                <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
                  {language === 'ro' ? '02 / MANIFESTUL NOSTRU' : '02 / НАШ МАНИФЕСТ'}
                </span>
                <span className="w-6 h-[1px] bg-[#F4B41A]" />
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#F5F1EB]">
                {t.philosophy.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  icon: UtensilsCrossed, 
                  num: '01', 
                  title: t.philosophy.item1Title, 
                  desc: t.philosophy.item1Desc 
                },
                { 
                  icon: Flame, 
                  num: '02', 
                  title: t.philosophy.item2Title, 
                  desc: t.philosophy.item2Desc 
                },
                { 
                  icon: Leaf, 
                  num: '03', 
                  title: t.philosophy.item3Title, 
                  desc: t.philosophy.item3Desc 
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative p-8 rounded-3xl bg-[#181512] border border-[#26211C] hover:border-[#F4B41A]/40 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-xl bg-[#0E0C0A] border border-[#26211C] flex items-center justify-center group-hover:border-[#F4B41A]/50 transition-colors">
                      <item.icon className="w-6 h-6 text-[#F4B41A]" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-[#26211C] group-hover:text-[#F4B41A]/30 transition-colors">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl font-bold text-[#F5F1EB] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A89F94] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Atmosphere & Space Section */}
        <section className="py-24 bg-[#181512] border-t border-[#26211C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Visual Left */}
              <div className="lg:col-span-6 relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#0E0C0A] border border-[#26211C]">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop"
                  alt="#Haipanici Interior Atmosphere"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Story Right */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-6 h-[1px] bg-[#F4B41A]" />
                    <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
                      {language === 'ro' ? '03 / SPAȚIUL NOSTRU' : '03 / НАШЕ ПРОСТРАНСТВО'}
                    </span>
                  </div>
                  <h2 className="font-serif-editorial text-4xl sm:text-5xl font-bold text-[#F5F1EB] leading-tight">
                    {t.atmosphere.heading}
                  </h2>
                </div>

                <p className="text-base text-[#A89F94] leading-relaxed">
                  {t.atmosphere.p1}
                </p>

                <p className="text-base text-[#A89F94] leading-relaxed">
                  {t.atmosphere.p2}
                </p>

                <div className="pt-4">
                  <button
                    onClick={() => onNavigate('menu')}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F4B41A] hover:bg-[#FFC83B] text-[#0E0C0A] font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#F4B41A]/10 cursor-pointer"
                  >
                    <span>{t.atmosphere.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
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
