"use client";

import React from 'react';
import { motion, useReducedMotion, Variants } from 'framer-motion';

const MenuHeroSection: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const contentVariants: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.6,
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.45 } },
  };

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#702219] via-[#8f2d22] to-[#bb3b2b] px-5 py-16 text-cream sm:px-8 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-32 -z-10 h-[420px] w-[420px] rounded-full border border-white/10 bg-white/[0.04]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-[-6rem] -z-10 h-[420px] w-[420px] rounded-full border border-white/10"
      />

      <motion.div
        className="mx-auto max-w-[1280px] text-center"
        variants={contentVariants}
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-white/70"
        >
          Les saveurs du Café Antoine
        </motion.p>
        <motion.h1
          variants={itemVariants}
          className="text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Notre menu <span className="text-[#f6c6a9]">savoureux</span>
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-white/80 sm:text-xl sm:leading-8"
        >
          Une expérience gustative qui éveillera vos papilles
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#f6c6a9]"
        />
      </motion.div>
    </section>
  );
};

export default MenuHeroSection;
