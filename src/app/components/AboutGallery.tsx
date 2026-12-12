"use client";

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const photos = [
  {
    src: '/assets/images/cafe1.jpg',
    alt: 'Vue du Café Antoine',
    caption: 'Un cadre accueillant',
  },
  {
    src: '/assets/images/cafe2.jpg',
    alt: 'Ambiance du Café Antoine',
    caption: 'Le plaisir de partager',
  },
  {
    src: '/assets/images/cafe3.jpg',
    alt: 'Un moment au Café Antoine',
    caption: 'Des instants conviviaux',
  },
  {
    src: '/assets/images/cafe5.jpg',
    alt: 'Découverte du Café Antoine',
    caption: 'Une pause gourmande',
  },
];

const AboutGallery = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#bb3b2b]">
            En images
          </p>
          <h2 className="text-4xl font-black tracking-tight text-[#221e22] sm:text-5xl">
            L&apos;univers Café Antoine
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <motion.article
              key={photo.src}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.1,
                ease: 'easeOut',
              }}
              className="group relative isolate h-64 overflow-hidden rounded-[1.5rem] bg-[#221e22] shadow-[0_14px_32px_rgba(54,16,11,0.12)] sm:h-72"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <h3 className="absolute inset-x-0 bottom-0 p-5 text-lg font-extrabold text-white sm:p-6 sm:text-xl">
                {photo.caption}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutGallery;
