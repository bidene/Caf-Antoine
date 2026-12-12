import Link from 'next/link';
import { FaQuoteLeft } from 'react-icons/fa';
import { MdOutlineArrowRightAlt } from 'react-icons/md';

const AboutCafeAntoine = () => {
  return (
    <section id="about" className="mx-auto max-w-[1500px] scroll-mt-8 px-5 pb-16 md:px-10 md:pb-24 lg:px-16">
      <div className="grid overflow-hidden rounded-[2rem] bg-cream shadow-[0_25px_70px_rgba(54,16,11,0.16)] md:grid-cols-[1.55fr_0.85fr]">
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#bb3b2b]">
            Notre histoire
          </p>
          <h2 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-[#221e22] sm:text-5xl lg:text-6xl">
            À propos de Café Antoine
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#595451] sm:text-lg sm:leading-8">
            Plus qu’une cafétéria, Café Antoine est un lieu de partage où chaque
            tasse de dèguè et chaque bouchée de spaghetti rassemblent la
            communauté des Antoinais. Détendez-vous dans une ambiance
            chaleureuse et savourez des plats préparés avec passion pour une
            expérience unique et authentique.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex w-fit items-center gap-4 rounded-full bg-[#bb3b2b] px-5 py-3 font-bold text-white transition-colors hover:bg-[#982e22]"
          >
            Devenir Antoinais
            <MdOutlineArrowRightAlt
              aria-hidden="true"
              className="rounded-full bg-white/15 p-1 text-2xl transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        <blockquote className="relative flex min-h-[280px] flex-col justify-center overflow-hidden bg-[#8f2d22] p-8 text-cream sm:p-10 lg:p-12">
          <FaQuoteLeft aria-hidden="true" className="mb-7 text-4xl text-white/35 sm:text-5xl" />
          <p className="relative text-2xl font-semibold italic leading-relaxed sm:text-3xl">
            Le café, c&apos;est bien plus qu&apos;une boisson : c&apos;est un moment de
            partage et de convivialité.
          </p>
          <footer className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-white/75">
            — Les Antoinais
          </footer>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -right-8 text-[15rem] font-black leading-none text-white/[0.04]"
          >
            “
          </span>
        </blockquote>
      </div>
    </section>
  );
};

export default AboutCafeAntoine;
