"use client";

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    quote:
      "Je suis tombé amoureux de Café Antoine dès ma première visite ! L’atmosphère est chaleureuse et accueillante, et le dèguè est tout simplement délicieux. Je recommande vivement ce café à tout le monde !",
    author: 'Kévin D.',
    role: 'Client fidèle',
    image: '/assets/images/cafe2.jpg',
  },
  {
    quote:
      'Café Antoine est mon nouveau lieu de prédilection pour déjeuner et me divertir depuis deux mois. L’ambiance est parfaite pour se divertir en communauté. Et bien sûr, le dèguè antoinais est excellent !',
    author: 'Boris DOSSOU',
    role: 'Client fidèle',
    image: '/assets/images/food7.jpg',
  },
  {
    quote:
      'Un endroit agréable pour se retrouver entre amis. Le personnel est accueillant, les plats sont savoureux et l’espace jeux rend chaque visite encore plus sympa.',
    author: 'Aïcha M.',
    role: 'Cliente régulière',
    image: '/assets/images/cafe1.jpg',
  },
  {
    quote:
      'J’y ai passé un très bon moment en famille. On a pu déjeuner tranquillement, profiter de l’ambiance et terminer avec un délicieux dessert.',
    author: 'Marius K.',
    role: 'Visiteur',
    image: '/assets/images/cafe3.jpg',
  },
];

const AboutTestimonials = () => {
  const reduceMotion = useReducedMotion();
  const entranceAnimations = [
    { opacity: 0, x: -36, y: 0, scale: 1, rotate: 0 },
    { opacity: 0, x: 36, y: 0, scale: 1, rotate: 0 },
    { opacity: 0, x: 0, y: 30, scale: 0.94, rotate: 0 },
    { opacity: 0, x: 0, y: -24, scale: 1, rotate: -1.5 },
  ];

  return (
    <section className="bg-cream px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#bb3b2b]">
            Vos mots nous touchent
          </p>
          <h2 className="text-4xl font-black tracking-tight text-[#221e22] sm:text-5xl">
            Ce qu&apos;ils disent de nous
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.author}
              initial={reduceMotion ? false : entranceAnimations[index % entranceAnimations.length]}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              transition={{
                duration: reduceMotion ? 0 : 0.55,
                delay: reduceMotion ? 0 : (index % 2) * 0.12,
                ease: 'easeOut',
              }}
              className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#bb3b2b]/10 bg-white p-7 shadow-[0_16px_40px_rgba(54,16,11,0.08)] sm:p-9"
            >
              <FaQuoteLeft
                aria-hidden="true"
                className="mb-5 text-3xl text-[#bb3b2b]/35"
              />
              <p className="flex-1 text-base leading-7 text-[#393431] sm:text-lg sm:leading-8">
                {testimonial.quote}
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#221e22]/10 pt-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[#f0e9dd]">
                    <Image
                      src={testimonial.image}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#221e22]">
                      {testimonial.author}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#766e68]">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonials;
