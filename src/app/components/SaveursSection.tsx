'use client';

import React from 'react';
import Image from 'next/image';

const CafeAntoine: React.FC = () => {
  return (
    <section>
      <article className="px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
          <div className="text-cream">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-white/70">
              L&apos;esprit du Café Antoine
            </p>
            <h2 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Saveurs, convivialité &amp; tradition
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Découvrez nos spécialités maison, préparées avec des ingrédients
              frais et savoureux. Pour un repas traditionnel, une pause-café ou
              un verre entre amis, notre équipe vous accueille avec le sourire.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-4">
              {[
                { value: '01', label: 'Cuisine maison' },
                { value: '02', label: 'Accueil chaleureux' },
                { value: '03', label: 'Moments à partager' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-[#8f2d22]/45 px-3 py-5 text-center sm:px-5 sm:py-6"
                >
                  <p className="text-2xl font-black sm:text-3xl">{value}</p>
                  <p className="mt-2 text-xs leading-4 text-white/70 sm:text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <Image
              src="/assets/images/cafe-antoine.png"
              alt="Accueil chaleureux et spécialités du Café Antoine"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-contain"
            />
          </div>
        </div>
      </article>

      <aside className="px-5 py-14 text-cream sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-white/70">
                Un goût à découvrir
              </p>
              <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
                Nos spécialités maison
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/75 sm:text-base">
              Des recettes généreuses, préparées avec soin et inspirées de nos
              saveurs préférées.
            </p>
          </div>

          <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[210px] lg:grid-cols-3 lg:gap-5">
            {[
              {
                name: 'Salade Mexicaine',
                src: '/assets/images/saladantoinaise.jpg',
                className: 'lg:row-span-2',
              },
              {
                name: 'Riz créole Antoinais',
                src: '/assets/images/riz.jpg',
                className: '',
              },
              {
                name: 'Amiwô ailero',
                src: '/assets/images/pate-rouge.jpg',
                className: '',
              },
              {
                name: 'Dèguè',
                src: '/assets/images/food3.jpg',
                className: '',
              },
              {
                name: 'Chawama',
                src: '/assets/images/cafe2.jpg',
                className: 'sm:col-span-2 lg:col-span-1',
              },
            ].map(({ name, src, className }) => (
              <article
                key={name}
                className={`group relative isolate overflow-hidden rounded-2xl bg-[#221e22] ${className}`}
              >
                <Image
                  src={src}
                  alt={name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <h3 className="absolute inset-x-0 bottom-0 p-5 text-xl font-black uppercase leading-tight text-white sm:p-6 sm:text-2xl">
                  {name}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
};

export default CafeAntoine;