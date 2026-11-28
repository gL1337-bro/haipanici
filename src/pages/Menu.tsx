import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { dishes } from '../data/dishes';
import type { Dish } from '../data/dishes';
import { DishQuickViewModal } from '../components/DishQuickViewModal';
import { Search, Sparkles } from 'lucide-react';

interface MenuProps {
  language: Language;
  selectedDish: Dish | null;
  onDishSelect: (dish: Dish | null) => void;
}

type CategoryId = 'all' | 'burgers' | 'grill' | 'starters' | 'sauces' | 'drinks';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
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
      <main className="pt-28 pb-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1916] border border-[#2E2924] text-xs font-semibold uppercase tracking-widest text-[#F4B41A] mb-4">
              <Sparkles className="w-4 h-4" />
              #Haipanici Author's Kitchen
            </span>
            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F1EB] mb-4">
              {t.title}
            </h1>
            <p className="text-lg text-[#A89F94]">
              {t.subtitle}
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            {/* Category Pills + Search */}
            <div className="flex flex-wrap gap-2 mb-4 md:mb-0">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`px-4 py-2 rounded-full bg-${cat.id === activeCategory ? '#F4B41A' : '#1C1916'} border border-${cat.id === activeCategory ? '#F4B41A' : '#2E2924'} text-${cat.id === activeCategory ? '#12100E' : '#A89F94'} font-semibold uppercase text-xs transition-colors group ${cat.id === activeCategory ? 'shadow-md' : ''} ${cat.id === 'all' && 'border-b-2'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveCategory(cat.id);
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#2E2924]" />
              <input
                type="text"
                placeholder={t.searchPlaceholder || 'Căutare preparate...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-[#1C1916] border border-[#2E2924] text-[#F5F1EB] placeholder-[#A89F94]/50 text-sm focus:outline-none focus:border-[#F4B41A] focus:ring-1 focus:ring-[#F4B41A] transition-all duration-300"
              />
            </div>
          </div>

          {/* Dishes Grid */}
          <AnimatePresence mode="wait">
            {filteredDishes.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-24 bg-[#1C1916]/40 border border-[#2E2924] rounded-3xl"
              >
                <p className="text-lg text-[#A89F94] mb-2">
                  {language === 'ro' ? 'Niciun preparat găsit.' : 'Ничего не найдено.'}
                </p>
                <p className="text-xs text-[#A89F94]/70">
                  {language === 'ro' ? 'Încercați alte criterii de căutare sau altă categorie.' : 'Попробуйте изменить поисковый запрос или категорию.'}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activeCategory + searchQuery}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredDishes.map((dish, index) => (
                  <motion.article
                    key={dish.id}
                    variants={cardVariants}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -6, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
                    className="group relative bg-[#1C1916] border border-[#2E2924] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#F4B41A]/50 cursor-pointer flex flex-col justify-between"
                    onClick={() => onDishSelect(dish)}
                  >
                    <div>
                      {/* Image Container */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#12100E]">
                        <img
                          src={dish.image}
                          alt={dish.title[language]}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1916] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {/* Badge */}
                        {dish.badge && (
                          <div className="absolute top-3 left-3 z-10">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                dish.badge === 'hit'
                                  ? 'bg-[#C84B31] text-white shadow-md'
                                  : dish.badge === 'chefsChoice'
                                  ? 'bg-[#F4B41A] text-[#12100E] shadow-md'
                                  : 'bg-[#C84B31]/90 text-white shadow-md'
                              }`}
                            >
                              <Award className="w-3 h-3" />
                              {badgeT[dish.badge]}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-[#A89F94]">
                          <span className="uppercase text-[#F4B41A]/90 font-semibold">{dish.category}</span>
                          <span className="flex items-center gap-1">
                            <Scale className="w-3 h-3" />
                            {dish.weight} {dish.unit || t.weightUnit}
                          </span>
                        </div>

                        <h3 className="font-serif-editorial text-xl font-bold text-[#F5F1EB] group-hover:text-[#F4B41A] transition-colors">
                          {dish.title[language]}
                        </h3>

                        <p className="text-sm text-[#A89F94] line-clamp-2 leading-relaxed">
                          {dish.description[language]}
                        </p>
                      </div>
                    </div>

                    {/* Footer / Price */}
                    <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#2E2924]/60">
                      <div className="text-xl font-bold text-[#FFC83B]">
                        {dish.price} <span className="text-xs text-[#A89F94] font-normal">{t.currency}</span>
                      </div>
                      <button
                        className="px-4 py-2 rounded-full bg-[#12100E] border border-[#2E2924] text-xs font-bold uppercase tracking-wider text-[#F5F1EB] group-hover:bg-[#F4B41A] group-hover:text-[#12100E] group-hover:border-[#F4B41A] transition-all"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDishSelect(dish);
                        }}
                      >
                        {t.close}
                      </button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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
