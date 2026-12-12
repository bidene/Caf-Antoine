import { FaHeart, FaUsers } from 'react-icons/fa';
import { GiFruitBowl } from 'react-icons/gi';

const missions = [
  {
    title: 'Produits frais',
    description: 'Des ingrédients locaux et bio sélectionnés avec soin',
    icon: GiFruitBowl,
  },
  {
    title: 'Passion & partage',
    description: 'Transmettre notre amour du bon café depuis 2015',
    icon: FaHeart,
  },
  {
    title: 'Communauté',
    description: 'Un lieu de rencontre et de partage pour tous',
    icon: FaUsers,
  },
];

const AboutMissions = () => {
  return (
    <section id="mission" className="bg-[#8f2d22] px-5 py-14 text-cream sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-white/70">
            Ce qui nous anime
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Notre mission
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {missions.map(({ title, description, icon: Icon }, index) => (
            <article
              key={title}
              className="group rounded-[1.75rem] border border-white/60 bg-cream p-7 text-center text-[#221e22] shadow-[0_18px_40px_rgba(50,10,5,0.16)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(50,10,5,0.24)] sm:p-8"
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#bb3b2b] text-3xl text-white transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                <Icon aria-hidden="true" />
              </span>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#bb3b2b]/70">
                0{index + 1}
              </p>
              <h3 className="mt-2 text-2xl font-extrabold text-[#8f2d22]">
                {title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs leading-7 text-[#595451]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMissions;
