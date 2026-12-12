import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden px-5 py-12 text-white sm:px-8 md:py-16 lg:min-h-[82vh] lg:px-12 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 -z-10 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#d85b43]/25 blur-3xl"
      />

      <div className="mx-auto grid min-h-[560px] max-w-[1400px] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div className="relative z-10 flex flex-col items-start">
          <svg
            aria-hidden="true"
            className="mb-5 h-5 w-20 text-cream sm:w-24"
            viewBox="0 0 100 20"
            fill="none"
          >
            <path
              d="M0 10Q12.5 0 25 10T50 10T75 10T100 10"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <p className="text-sm font-bold uppercase tracking-[0.22em] text-white/75 sm:text-base">
            La Cafette qui rassemble
          </p>

          <h1 className="mt-4 max-w-3xl text-[clamp(3.5rem,9vw,7.5rem)] font-black leading-[0.88] tracking-[-0.055em] text-white">
            SAVEURS <span className="text-[#f6c6a9]">&amp;</span>
            <br />
            DOUCEURS
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-7 text-white/85 sm:text-xl sm:leading-8">
            Le café, c&apos;est bien plus qu&apos;une boisson, c&apos;est un moment de
            partage et de convivialité.
          </p>

          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 font-bold uppercase tracking-wide text-[#8f2d22] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl"
          >
            <span aria-hidden="true">🍽️</span>
            Réservez
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8f2d22] text-cream transition-transform group-hover:translate-x-1">
              <span aria-hidden="true">↗</span>
            </span>
          </Link>

          <svg
            aria-hidden="true"
            className="mt-10 h-5 w-20 self-end text-cream sm:w-24 lg:mr-8"
            viewBox="0 0 100 20"
            fill="none"
          >
            <path
              d="M0 10Q12.5 0 25 10T50 10T75 10T100 10"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-[620px] items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full border border-white/10 bg-gradient-to-br from-white/10 to-[#7f261e]/10 shadow-[inset_0_0_70px_rgba(255,255,255,0.06)]"
          />
          <Image
            src="/assets/images/burger.png"
            alt="Burger maison garni de fromage, légumes frais et steak"
            width={620}
            height={400}
            priority
            sizes="(max-width: 1024px) 90vw, 48vw"
            className="relative z-10 h-auto w-full object-contain drop-shadow-[0_30px_35px_rgba(63,16,10,0.28)] transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
