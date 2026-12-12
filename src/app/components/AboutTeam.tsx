import Image from 'next/image';

const teamMembers = [
  {
    name: 'Boris',
    role: 'Les Chefs Cuisiniers',
    image: '/assets/images/cafe3.jpg',
  },
  {
    name: 'DOSSOU Antoine',
    role: 'Le Fondateur du Café',
    image: '/assets/images/ananas.jpg',
  },
  {
    name: 'Amina',
    role: 'Chef Cuisinière',
    image: '/assets/images/orange.jpg',
  },
];

const AboutTeam = () => {
  return (
    <section className="bg-[#bb3b2b] px-5 py-14 text-cream sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-white/70">
            Les personnes derrière l&apos;accueil
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
            Rencontrez notre équipe
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="group overflow-hidden rounded-[1.75rem] border border-white/60 bg-cream text-[#221e22] shadow-[0_18px_40px_rgba(70,20,12,0.16)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(70,20,12,0.24)]"
            >
              <div className="relative h-56 overflow-hidden bg-[#8f2d22] sm:h-64">
                <Image
                  src={member.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#bb3b2b]">
                  {member.role}
                </p>
                <h3 className="mt-2 text-2xl font-black sm:text-3xl">
                  {member.name}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTeam;
