"use client";

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface MenuCategoryNavProps {
  onSelectCategory: (category: string) => void;
  activeCategory: string;
}

const categories = [
  { id: 'all', label: 'Tout le menu' },
  { id: 'starters', label: 'Entrées' },
  { id: 'mains', label: 'Plats' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Boissons' },
];

const MenuCategoryNav: React.FC<MenuCategoryNavProps> = ({
  onSelectCategory,
  activeCategory,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label="Catégories du menu"
      className="sticky top-0 z-30 border-b border-[#8f2d22]/10 bg-[#fffdf7]/95 shadow-[0_8px_24px_rgba(54,16,11,0.08)] backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="flex gap-2 overflow-x-auto py-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map(({ id, label }) => {
            const isActive = activeCategory === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectCategory(id)}
                aria-pressed={isActive}
                className={`relative isolate shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2d22] focus-visible:ring-offset-2 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#625b56] hover:text-[#8f2d22]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-menu-category"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-[#8f2d22] shadow-md shadow-[#8f2d22]/20"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 500, damping: 36 }
                    }
                  />
                )}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default MenuCategoryNav;
