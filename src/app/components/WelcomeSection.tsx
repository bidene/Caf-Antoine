'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaCalendarAlt, FaCoffee, FaThumbsUp, FaUsers } from 'react-icons/fa';
import { MdOutlineArrowRightAlt } from 'react-icons/md';

const slides = [
  { src: '/assets/images/cafe1.jpg', alt: 'Tasse de café au Café Antoine' },
  { src: '/assets/images/cafe2.jpg', alt: 'Ambiance chaleureuse du café' },
  { src: '/assets/images/cafe3.jpg', alt: 'Un moment convivial au Café Antoine' },
];

const highlights = [
  { value: '20+', label: 'Éléments au menu', icon: FaCoffee },
  { value: '30+', label: 'Visites par jour', icon: FaUsers },
  { value: '1000+', label: 'Avis positifs', icon: FaThumbsUp },
  { value: '50+', label: 'Événements organisés', icon: FaCalendarAlt },
];

const WelcomeAntoine: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="mx-auto max-w-[1500px] px-5 py-14 md:px-10 md:py-20 lg:px-16">
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-center rounded-[2rem] border border-white/15 bg-[#9f3024]/40 p-7 text-cream sm:p-10 lg:col-span-5">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-white/75">
            Bienvenue chez nous
          </p>
          <h2 className="max-w-xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
            Bienvenue à toi, Antoinais !
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/80 sm:text-lg">
            Café Antoine est un lieu où les saveurs du café se mêlent à la
            convivialité des Antoinais.
          </p>
          <Link
            href="#about"
            className="group mt-7 inline-flex w-fit items-center gap-4 rounded-full bg-cream px-5 py-3 font-bold text-[#221e22] transition-colors hover:bg-white"
          >
            Découvrir notre histoire
            <MdOutlineArrowRightAlt
              aria-hidden="true"
              className="rounded-full bg-[#221e22] p-1 text-2xl text-cream transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-white/15 sm:min-h-[430px] lg:col-span-7">
          <Image
            key={slides[currentSlide].src}
            src={slides[currentSlide].src}
            alt={slides[currentSlide].alt}
            fill
            priority={currentSlide === 0}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/75">
                Saveurs & convivialité
              </p>
              <p className="mt-2 text-2xl font-bold sm:text-3xl">
                Un lieu, mille bons moments.
              </p>
            </div>
            <div className="flex shrink-0 gap-2" aria-label="Diapositive du carrousel">
              {slides.map((slide, index) => (
                <span
                  key={slide.src}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? 'w-7 bg-white' : 'w-2 bg-white/55'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
          {highlights.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex min-h-[112px] items-center gap-3 rounded-2xl border border-white/15 bg-[#7f261e]/35 p-4 text-cream sm:min-h-[126px] sm:gap-4 sm:p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl text-white sm:h-12 sm:w-12">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <p className="text-2xl font-black leading-none sm:text-3xl">{value}</p>
                <p className="mt-2 text-xs leading-4 text-white/75 sm:text-sm">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WelcomeAntoine;
