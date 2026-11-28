import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Dish } from '../data/dishes';
import type { Language } from '../data/translations';
import { translations } from '../data/translations';
import { X, Flame, Wine, AlertTriangle, Scale, Award } from 'lucide-react';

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

  return (
    <AnimatePresence>
      {dish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#12100E]/85 backdrop-blur-md"
          />

          {/* Modal Card Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1C1916] border border-[#2E2924] rounded-2xl shadow-2xl text-[#F5F1EB]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#12100E]/80 border border-[#2E2924] text-[#A89F94] hover:text-[#F4B41A] hover:bg-[#12100E] transition-all"
              aria-label={t.close}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Dish Photo */}
              <div className="relative h-64 md:h-full min-h-[280px] bg-[#12100E] overflow-hidden rounded-t-2xl md:rounded-tr-none md:rounded-l-2xl">
                <img
                  src={dish.image}
                  alt={dish.title[language]}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1916] via-transparent to-transparent md:hidden" />

                {/* Badge Overlay */}
                {dish.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        dish.badge === 'hit'
                          ? 'bg-[#C84B31] text-white shadow-lg'
                          : dish.badge === 'chefsChoice'
                          ? 'bg-[#F4B41A] text-[#12100E] shadow-lg'
                          : 'bg-[#C84B31]/90 text-white shadow-lg'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {badgeT[dish.badge]}
                    </span>
                  </div>
                )}
              </div>

              {/* Dish Details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  {/* Category & Weight */}
                  <div className="flex items-center justify-between text-xs text-[#A89F94] mb-2 font-mono">
                    <span className="uppercase tracking-widest text-[#F4B41A]/90 font-semibold">
                      {dish.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5 text-[#A89F94]" />
                      {dish.weight} {dish.unit || t.weightUnit}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-2xl sm:text-3xl font-serif-editorial font-bold text-[#F5F1EB] leading-tight mb-3">
                    {dish.title[language]}
                  </h2>

                  {/* Price */}
                  <div className="text-2xl font-bold text-[#FFC83B] mb-4">
                    {dish.price} <span className="text-sm text-[#A89F94] font-normal">{t.currency}</span>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#A89F94] leading-relaxed mb-6 border-b border-[#2E2924] pb-5">
                    {dish.description[language]}
                  </p>

                  {/* Ingredients List */}
                  <div className="space-y-2 mb-5">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5F1EB] flex items-center gap-2">
                      <Flame className="w-4 h-4 text-[#F4B41A]" />
                      {t.ingredients}
                    </h4>
                    <ul className="flex flex-wrap gap-1.5 text-xs text-[#A89F94]">
                      {dish.ingredients[language].map((ing, idx) => (
                        <li
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-[#12100E] border border-[#2E2924] text-[#F5F1EB]/90"
                        >
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Allergens & Calories */}
                  <div className="grid grid-cols-2 gap-4 mb-5 text-xs">
                    {dish.allergens[language].length > 0 && (
                      <div className="bg-[#12100E]/60 p-3 rounded-lg border border-[#2E2924]">
                        <span className="text-[#C84B31] font-semibold flex items-center gap-1 mb-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          {t.allergens}
                        </span>
                        <p className="text-[#A89F94]">{dish.allergens[language].join(', ')}</p>
                      </div>
                    )}
                    <div className="bg-[#12100E]/60 p-3 rounded-lg border border-[#2E2924]">
                      <span className="text-[#A89F94] font-semibold block mb-1">
                        {t.calories}
                      </span>
                      <p className="text-[#F5F1EB] font-mono">{dish.calories}</p>
                    </div>
                  </div>

                  {/* Chef's Drink Pairing Note */}
                  {dish.pairing && (
                    <div className="bg-[#12100E] p-4 rounded-xl border border-[#F4B41A]/30 text-xs">
                      <div className="flex items-center gap-2 text-[#F4B41A] font-bold uppercase tracking-wider mb-1">
                        <Wine className="w-4 h-4" />
                        {t.chefPairing}
                      </div>
                      <p className="text-[#A89F94] italic">{dish.pairing[language]}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
