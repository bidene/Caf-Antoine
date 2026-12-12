import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';

const AboutCTA = () => {
  return (
    <section className="bg-cream px-5 pb-14 sm:px-8 md:pb-20">
      <div className="mx-auto max-w-[1280px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#9f3024] to-[#702219] px-6 py-12 text-center text-cream shadow-[0_24px_60px_rgba(54,16,11,0.2)] sm:px-10 sm:py-16">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-white/70">
          Rejoignez l&apos;aventure
        </p>
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
          Envie de nous rejoindre ?
        </h2>
        <Link
          href="/contact"
          className="group mt-7 inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 font-bold text-[#8f2d22] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
        >
          Contactez-nous
          <FiArrowUpRight
            aria-hidden="true"
            className="text-xl transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </section>
  );
};

export default AboutCTA;
