import Image from 'next/image';
import { BiCoffee, BiHeart } from 'react-icons/bi';

const AboutHistory = () => {
  return (
    <section className="bg-cream px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(54,16,11,0.16)] sm:min-h-[420px]">
          <Image
            src="/assets/images/cafe5.jpg"
            alt="Plat préparé et servi au Café Antoine"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>

        <div className="py-2">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-[#bb3b2b]">
            Une aventure humaine
          </p>
          <h2 className="text-4xl font-black leading-tight tracking-tight text-[#221e22] sm:text-5xl">
            Depuis 2015...
          </h2>
          <p className="mt-5 text-base leading-7 text-[#595451] sm:text-lg sm:leading-8">
            Fondé par Antoine Dossou, passionné de café et de rencontres
            humaines, notre établissement est devenu un lieu incontournable de
            Cotonou.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-4 rounded-2xl border border-[#bb3b2b]/10 bg-white p-4 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#bb3b2b]/10 text-2xl text-[#bb3b2b]">
                <BiCoffee aria-hidden="true" />
              </span>
              <p className="font-semibold leading-6 text-[#393431]">
                Cafés 100% bio provenant de plantations locales
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-[#bb3b2b]/10 bg-white p-4 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#bb3b2b]/10 text-2xl text-[#bb3b2b]">
                <BiHeart aria-hidden="true" />
              </span>
              <p className="font-semibold leading-6 text-[#393431]">
                Engagés dans le développement durable
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHistory;
