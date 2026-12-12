import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi';

const CafeSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-[1500px] px-5 py-10 md:px-10 md:py-14 lg:px-16">
      <div className="relative isolate min-h-[440px] overflow-hidden rounded-[2rem] bg-[#221e22] sm:min-h-[520px] lg:min-h-[600px]">
        <Image
          src="/assets/images/cafe3.jpg"
          alt="Les clients profitent de l’espace jeux du Café Antoine"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 90vw"
          className="z-0 object-cover object-center"
        />
        <div className="absolute inset-0 z-10 bg-black/45" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />

        <div className="relative z-20 flex min-h-[440px] items-end p-5 text-white sm:min-h-[520px] sm:p-10 lg:min-h-[600px] lg:p-14">
          <div className="max-w-3xl rounded-2xl border border-white/15 bg-black/55 p-6 shadow-2xl backdrop-blur-sm sm:p-8 lg:p-10">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.24em] text-white">
              <span className="h-px w-8 bg-[#f09b8e]" aria-hidden="true" />
              Café, jeux & convivialité
            </p>
            <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Café Antoine
            </h2>
            <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-white sm:text-lg sm:leading-8 lg:text-xl">
              Entre amis ou en famille, profitez d&apos;une pause gourmande et d&apos;un
              moment de détente dans notre espace jeux. Ici, on se retrouve, on
              partage et on savoure.
            </p>
            <Link
              href="/contact"
              className="group mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[#bb3b2b] px-6 py-3.5 font-bold text-white transition-colors hover:bg-[#d04b39]"
            >
              Nous rendre visite
              <FiArrowUpRight
                aria-hidden="true"
                className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        <div className="absolute right-6 top-6 z-20 hidden items-center gap-2 rounded-full border border-white/20 bg-black/65 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm sm:flex lg:right-8 lg:top-8">
          <FiMapPin aria-hidden="true" className="text-[#f09b8e]" />
          Cotonou, Bénin
        </div>
      </div>
    </section>
  );
};

export default CafeSection;
