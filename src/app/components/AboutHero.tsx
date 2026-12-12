import Image from 'next/image';

const AboutHero = () => {
  return (
    <section className="relative isolate flex min-h-[440px] items-center overflow-hidden bg-[#221e22] sm:min-h-[520px] lg:min-h-[600px]">
      <Image
        src="/assets/images/cafe1.jpg"
        alt="Ambiance chaleureuse à l’intérieur du Café Antoine"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/35 to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-5 py-20 text-white sm:px-8 lg:px-12">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-white/75">
          Café Antoine · Cotonou
        </p>
        <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          Notre histoire
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-7 text-white/85 sm:text-xl sm:leading-8">
          Découvrez l&apos;univers chaleureux de Café Antoine
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
