"use client";

import React from 'react';
import Image from 'next/image';
import { FiPlus } from 'react-icons/fi';
import { motion, useReducedMotion } from 'framer-motion';
import { MenuItem } from '../data/menuData';

interface MenuItemCardProps {
  item: MenuItem;
  animationDelay?: string;
  onAddToCart: (item: MenuItem) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({
  item,
  animationDelay,
  onAddToCart,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : Number.parseFloat(animationDelay || '0') / 1000,
      }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#221e22]/[0.06] bg-white shadow-[0_12px_30px_rgba(54,16,11,0.07)] transition-shadow duration-300 hover:shadow-[0_20px_40px_rgba(54,16,11,0.13)]"
      data-category={item.category}
    >
      <div className="relative h-52 overflow-hidden bg-[#f0e9dd] sm:h-56">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-extrabold leading-snug text-[#221e22]">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-[#f8eee5] px-3 py-1.5 text-sm font-extrabold text-[#9f3024]">
            {item.price}
          </span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-6 text-[#766e68]">
          {item.description}
        </p>

        <button
          type="button"
          onClick={() => onAddToCart(item)}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8f2d22] px-4 py-3 font-bold text-white transition-colors hover:bg-[#bb3b2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2d22] focus-visible:ring-offset-2"
        >
          <FiPlus aria-hidden="true" className="text-lg" />
          Ajouter
        </button>
      </div>
    </motion.article>
  );
};

export default MenuItemCard;
