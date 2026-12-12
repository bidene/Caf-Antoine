"use client";

import React, { useEffect, useState } from 'react';
import MenuHeroSection from '../components/MenuHeroSection';
import MenuCategoryNav from '../components/MenuCategoryNav';
import MenuCategorySection from '../components/MenuCategorySection';
import { menuData, MenuItem } from '../data/menuData';

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [, setCart] = useState<MenuItem[]>([]);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
  };

  useEffect(() => {
    const targetId = activeCategory === 'all' ? 'menu-content' : activeCategory;
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeCategory]);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prevCart) => [...prevCart, item]);
    console.log(`Article ajouté au panier : ${item.name}`);
  };

  const categoriesToRender = [
    { id: 'starters', title: 'Nos Entrées', data: menuData.filter(item => item.category === 'starters') },
    { id: 'mains', title: 'Plats Principaux', data: menuData.filter(item => item.category === 'mains') },
    { id: 'desserts', title: 'Desserts', data: menuData.filter(item => item.category === 'desserts') },
    { id: 'drinks', title: 'Boissons', data: menuData.filter(item => item.category === 'drinks') },
  ];

  return (
    <>
      <MenuHeroSection />

      <MenuCategoryNav onSelectCategory={handleSelectCategory} activeCategory={activeCategory} />

      <div id="menu-content" className="scroll-mt-20 bg-[#fffaf3] px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-[1280px]">
          {activeCategory === 'all' ? (
            categoriesToRender.map(category => (
              <MenuCategorySection
                key={category.id}
                id={category.id}
                title={category.title}
                items={category.data}
                onAddToCart={handleAddToCart}
              />
            ))
          ) : (
            categoriesToRender
              .filter(cat => cat.id === activeCategory)
              .map(category => (
                <MenuCategorySection
                  key={category.id}
                  id={category.id}
                  title={category.title}
                  items={category.data}
                  onAddToCart={handleAddToCart}
                />
              ))
          )}
        </div>
      </div>
    </>
  );
};

export default MenuPage;