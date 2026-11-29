import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { dishes } from '../data/dishes';
import type { Dish } from '../data/dishes';
import { DishQuickViewModal } from '../components/DishQuickViewModal';
import { Search, Scale, LayoutGrid, List, ChevronRight } from 'lucide-react';

interface MenuProps {
  language: Language;
  selectedDish: Dish | null;
  onDishSelect: (dish: Dish | null) => void;
}

type CategoryId = 'all' | 'burgers' | 'grill' | 'starters' | 'sauces' | 'drinks';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export const Menu: React.FC<MenuProps> = ({
  language,
  selectedDish,
  onDishSelect,
}) => {
  const t = translations[language].menu;
  const badgeT = translations[language].badges;

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories: { id: CategoryId; label: string }[] = [
    { id: 'all', label: t.categories.all },
    { id: 'burgers', label: t.categories.burgers },
    { id: 'grill', label: t.categories.grill },
    { id: 'starters', label: t.categories.starters },
    { id: 'sauces', label: t.categories.sauces },
    { id: 'drinks', label: t.categories.drinks },
  ];

  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const titleMatch = dish.title[language].toLowerCase().includes(query);
      const descMatch = dish.description[language].toLowerCase().includes(query);
      const ingredientMatch = dish.ingredients[language].some((i) => i.toLowerCase().includes(query));

      return matchesCategory && (titleMatch || descMatch || ingredientMatch);
    });
  }, [activeCategory, searchQuery, language]);

  return (
    <>
      <main className="pt-28 pb-24 min-h-screen bg-[#0E0C0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header without ugly plaque */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-6 h-[1px] bg-[#F4B41A]" />
              <span className="text-[11px] font-mono font-medium tracking-[0.3em] text-[#F4B41A] uppercase">
                A LA CARTE & AUTHOR'S SELECTION
              </span>
              <span className="w-6 h-[1px] bg-[#F4B41A]" />
            </div>
            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F1EB] mb-4">
              {t.title}
            </h1>
            <p className="text-base sm:text-lg text-[#A89F94]">
              {t.subtitle}
            </p>
          </div>

          {/* Search, Filter & View Toggle Bar */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#26211C]">
            {/* Category Switchers */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                return (
                  <button
                    key={cat.id}
                    className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                      cat.id === activeCategory
                        ? 'bg-[#F4B41A] text-[#0E0C0A] font-bold shadow-md shadow-[#F4B41A]/20'
                        : 'bg-[#181512] text-[#A89F94] border border-[#26211C] hover:text-[#F5F1EB] hover:border-[#F4B41A]/40'
                    }`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Search & View Switcher */}
            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A89F94]" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-[#181512] border border-[#26211C] text-[#F5F1EB] placeholder-[#A89F94]/50 text-xs focus:outline-none focus:border-[#F4B41A] transition-colors"
                />
              </div>

              {/* View Switcher Buttons */}
              <div className="flex items-center p-1 rounded-full bg-[#181512] border border-[#26211C] shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-[#F4B41A] text-[#0E0C0A]' : 'text-[#A89F94] hover:text-[#F5F1EB]'
                  }`}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-[#F4B41A] text-[#0E0C0A]' : 'text-[#A89F94] hover:text-[#F5F1EB]'
                  }`}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Dishes Presentation */}
          <AnimatePresence>
            {filteredDishes.length === 0 ? (
              <div className="text-center py-20 bg-[#181512] border border-[#26211C] rounded-3xl">
                <p className="text-base text-[#A89F94] mb-1">
                  {language === 'ro' ? 'Niciun preparat găsit.' : 'Ничего не найдено.'}
                </p>
                <p className="text-xs text-[#A89F94]/60">
                  {language === 'ro' ? 'Încercați alte criterii de căutare.' : 'Попробуйте изменить поисковый запрос.'}
                </p>
              </div>
            ) : viewMode === 'grid' ? (
              /* GRID VIEW */
              <motion.div
                key={`grid-${activeCategory}-${searchQuery}`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredDishes.map((dish) => (
                  <motion.article
                    key={dish.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
                    whileHover={{ y: -6 }}
                    className="motion-card group relative bg-[#181512] border border-[#26211C] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#F4B41A]/50 cursor-pointer flex flex-col justify-between"
                    onClick={() => onDishSelect(dish)}
                  >
                    <div>
                      {/* Image */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#0E0C0A]">
                        <img
                          src={dish.image}
                          alt={dish.title[language]}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#181512] via-transparent to-transparent opacity-50" />

                        {dish.badge && (
                          <div className="absolute top-3 left-3 z-10">
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] font-semibold bg-[#0E0C0A]/85 backdrop-blur-md text-[#F4B41A] border border-[#F4B41A]/30">
                              {badgeT[dish.badge]}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-[#A89F94]">
                          <span className="uppercase text-[#F4B41A] font-semibold">{dish.category}</span>
                          <span className="flex items-center gap-1">
                            <Scale className="w-3 h-3" />
                            {dish.weight} {dish.unit || t.weightUnit}
                          </span>
                        </div>

                        <h3 className="font-serif-editorial text-2xl font-bold text-[#F5F1EB] group-hover:text-[#F4B41A] transition-colors leading-snug">
                          {dish.title[language]}
                        </h3>

                        <p className="text-xs text-[#A89F94] line-clamp-2 leading-relaxed">
                          {dish.description[language]}
                        </p>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-[#26211C]">
                      <div className="text-xl font-bold text-[#F4B41A] font-mono">
                        {dish.price} <span className="text-xs text-[#A89F94] font-normal font-sans">{t.currency}</span>
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A89F94] group-hover:text-[#F5F1EB] transition-colors flex items-center gap-1">
                        {language === 'ro' ? 'Detalii' : 'Подробнее'}
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              /* EDITORIAL LIST VIEW */
              <motion.div
                key={`list-${activeCategory}-${searchQuery}`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {filteredDishes.map((dish) => (
                  <motion.div
                    key={dish.id}
                    variants={cardVariants}
                    onClick={() => onDishSelect(dish)}
                    className="p-5 rounded-2xl bg-[#181512] border border-[#26211C] hover:border-[#F4B41A]/50 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-start md:items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#0E0C0A] shrink-0">
                        <img src={dish.image} alt={dish.title[language]} loading="lazy" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h4 className="font-serif-editorial text-xl font-bold text-[#F5F1EB] group-hover:text-[#F4B41A] transition-colors">
                            {dish.title[language]}
                          </h4>
                          {dish.badge && (
                            <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider bg-[#0E0C0A] text-[#F4B41A] border border-[#F4B41A]/30">
                              {badgeT[dish.badge]}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#A89F94] line-clamp-1 max-w-xl mt-1">
                          {dish.description[language]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-[#26211C]">
                      <span className="text-xs font-mono text-[#A89F94]">
                        {dish.weight} {dish.unit || t.weightUnit}
                      </span>
                      <span className="font-serif-editorial text-2xl font-bold text-[#F4B41A] font-mono">
                        {dish.price} <span className="text-xs text-[#A89F94] font-normal font-sans">{t.currency}</span>
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <DishQuickViewModal
        dish={selectedDish}
        language={language}
        onClose={() => onDishSelect(null)}
      />
    </>
  );
};
