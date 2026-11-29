import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Dish } from '../data/dishes';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { X, Flame, Wine, AlertTriangle, Scale } from 'lucide-react';

interface DishQuickViewModalProps {
  dish: Dish | null;
  language: Language;
  onClose: () => void;
}

export const DishQuickViewModal: React.FC<DishQuickViewModalProps> = ({
  dish,
  language,
  onClose,
}) => {
  const t = translations[language].menu;
  const badgeT = translations[language].badges;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (dish) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden"
        onClick={onClose}
      >
        {/* Backdrop Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#0E0C0A]/95 backdrop-blur-sm"
        />

        {/* Modal Card Surface */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-hidden bg-[#181512] border border-[#26211C] rounded-3xl shadow-2xl text-[#F5F1EB] flex flex-col"
        >
          {/* Header with Close Button */}
          <div className="flex items-center justify-between p-6 border-b border-[#26211C] bg-[#18151A]/50">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-2 rounded-full bg-[#0E0C0A] border border-[#26211C] text-[#A89F94] hover:text-[#F4B41A] hover:border-[#F4B41A]/50 transition-all cursor-pointer"
              aria-label={t.close}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="overflow-y-auto p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Dish Photo */}
              <div className="relative h-64 md:h-auto min-h-[300px] bg-[#0E0C0A] overflow-hidden rounded-2xl">
                <img
                  src={dish.image}
                  alt={dish.title[language]}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512] via-transparent to-transparent md:hidden" />

                {/* Craft Tag */}
                {dish.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] font-semibold bg-[#0E0C0A]/85 backdrop-blur-md text-[#F4B41A] border border-[#F4B41A]/40 shadow-lg">
                      {badgeT[dish.badge]}
                    </span>
                  </div>
                )}
              </div>

              {/* Dish Details */}
              <div className="flex flex-col justify-between space-y-6">
                <div>
                  {/* Category & Weight */}
                  <div className="flex items-center justify-between text-xs text-[#A89F94] mb-2 font-mono">
                    <span className="uppercase tracking-[0.2em] text-[#F4B41A] font-semibold">
                      {dish.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5 text-[#A89F94]" />
                      {dish.weight} {dish.unit || t.weightUnit}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl sm:text-3xl font-serif-editorial font-bold text-[#F5F1EB] leading-tight mb-2">
                    {dish.title[language]}
                  </h2>

                  {/* Price */}
                  <div className="text-2xl font-bold text-[#F4B41A] mb-4 font-mono">
                    {dish.price} <span className="text-sm text-[#A89F94] font-normal font-sans">{t.currency}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#A89F94] leading-relaxed mb-5 border-b border-[#26211C] pb-4">
                    {dish.description[language]}
                  </p>

                  {/* Ingredients List */}
                  <div className="space-y-2 mb-5">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F1EB] flex items-center gap-2">
                      <Flame className="w-3.5 h-3.5 text-[#F4B41A]" />
                      {t.ingredients}
                    </h4>
                    <ul className="flex flex-wrap gap-1.5 text-xs text-[#A89F94]">
                      {dish.ingredients[language].map((ing, idx) => (
                        <li
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-[#0E0C0A] border border-[#26211C] text-[#F5F1EB]/90"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Allergens & Calories */}
                  <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
                    {dish.allergens[language].length > 0 && (
                      <div className="bg-[#0E0C0A] p-3 rounded-xl border border-[#26211C]">
                        <span className="text-[#C84B31] font-semibold flex items-center gap-1 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {t.allergens}
                        </span>
                        <p className="text-[#A89F94]">{dish.allergens[language].join(', ')}</p>
                      </div>
                    )}
                    <div className="bg-[#0E0C0A] p-3 rounded-xl border border-[#26211C]">
                      <span className="text-[#A89F94] font-semibold block mb-1">
                        {t.calories}
                      </span>
                      <p className="text-[#F5F1EB] font-mono">{dish.calories}</p>
                    </div>
                  </div>

                  {/* Drink Pairing Note */}
                  {dish.pairing && (
                    <div className="bg-[#0E0C0A] p-3.5 rounded-xl border border-[#F4B41A]/30 text-xs">
                      <div className="flex items-center gap-2 text-[#F4B41A] font-bold uppercase tracking-wider mb-1">
                        <Wine className="w-3.5 h-3.5" />
                        {t.chefPairing}
                      </div>
                      <p className="text-[#A89F94] italic">{dish.pairing[language]}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
