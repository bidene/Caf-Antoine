import React from 'react';
import MenuItemCard from './MenuItemCard';
import { MenuItem } from '../data/menuData';

interface MenuCategorySectionProps {
  id: string;
  title: string;
  items: MenuItem[];
  onAddToCart: (item: MenuItem) => void;
}

const MenuCategorySection: React.FC<MenuCategorySectionProps> = ({
  id,
  title,
  items,
  onAddToCart,
}) => {
  return (
    <section id={id} className="mb-16 scroll-mt-24 last:mb-0">
      <div className="mb-7 flex items-end gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#bb3b2b]">
            À découvrir
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#221e22] sm:text-4xl">
            {title}
          </h2>
        </div>
        <span className="mb-1 rounded-full bg-[#f2e7db] px-3 py-1 text-sm font-semibold text-[#766e68]">
          {items.length} {items.length > 1 ? 'articles' : 'article'}
        </span>
        <span className="mb-4 hidden h-px flex-1 bg-[#221e22]/10 sm:block" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item, index) => (
          <MenuItemCard
            key={item.id}
            item={item}
            animationDelay={`${index * 100}ms`}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default MenuCategorySection;
