"use client";

import React, { useState } from "react";
import Image from "next/image";

const menuSections = {
  specialites: [
    {
      name: "Chawama Cheddar",
      description:
        "Un mélange généreux de viande de bœuf hachée, de frites et de légumes frais.",
      price: "2 000 FCFA",
      image: "/assets/images/food1.jpg",
      rating: 5,
    },
    {
      name: "Pasta Carne",
      description: "Spaghetti et légumes frais, accompagnés de sauce tomate.",
      price: "600 FCFA",
      image: "/assets/images/food6.jpg",
      rating: 4,
    },
    {
      name: "Salade Antoinaise",
      description:
        "Une salade composée de légumes frais, d’œuf, de sauce onctueuse et de viande.",
      price: "1 500 FCFA",
      image: "/assets/images/food8.jpg",
      rating: 3,
    },
    {
      name: "Tortilla de Antonio",
      description:
        "Omelette aux frites de pomme de terre, enrobées de sauce et d’herbes.",
      price: "2 500 FCFA",
      image: "/assets/images/foodneuf.jpg",
      rating: 5,
    },
  ],
  cocktails: [
    {
      name: "Cocktail au raisin",
      description:
        "Un mélange rafraîchissant de raisin frais, de jus d’orange et de menthe.",
      price: "2 000 FCFA",
      image: "/assets/images/coktail-raisin.jpg",
      rating: 5,
    },
    {
      name: "Cocktail à l’ananas",
      description: "Un cocktail tropical rafraîchissant à base d’ananas frais.",
      price: "2 000 FCFA",
      image: "/assets/images/ananas.jpg",
      rating: 4,
    },
    {
      name: "Cocktail à la pastèque",
      description:
        "Un cocktail frais et léger, préparé avec de la pastèque juteuse.",
      price: "1 500 FCFA",
      image: "/assets/images/pasteque.jpg",
      rating: 3,
    },
    {
      name: "Cocktail à la fraise",
      description:
        "Un délicieux mélange de fraises fraîches et de jus de fruits.",
      price: "2 500 FCFA",
      image: "/assets/images/coktail.jpg",
      rating: 5,
    },
  ],
};

type MenuSection = keyof typeof menuSections;

const tabs: { id: MenuSection; label: string }[] = [
  { id: "specialites", label: "Nos spécialités" },
  { id: "cocktails", label: "Cocktails" },
];

const StaticMenuShowcase: React.FC = () => {
  const [activeSection, setActiveSection] = useState<MenuSection>("specialites");
  const items = menuSections[activeSection];

  return (
    <section className="bg-[#bb3b2b] px-5 py-14 text-white sm:px-8 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.22em] text-white/70">
              Préparé avec soin
            </p>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Les favoris de la maison
            </h2>
          </div>

          <div
            aria-label="Catégories du menu"
            className="flex w-fit rounded-full border border-white/20 bg-[#8f2d22]/50 p-1"
            role="tablist"
          >
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                id={`${id}-tab`}
                type="button"
                role="tab"
                aria-selected={activeSection === id}
                aria-controls={`${id}-panel`}
                onClick={() => setActiveSection(id)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:px-6 sm:text-base ${
                  activeSection === id
                    ? "bg-cream text-[#8f2d22] shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div
          id={`${activeSection}-panel`}
          role="tabpanel"
          aria-labelledby={`${activeSection}-tab`}
          className="grid gap-4 md:grid-cols-2 md:gap-5"
        >
          {items.map(({ name, description, price, image, rating }) => (
            <article
              key={name}
              className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/50 bg-cream p-3.5 text-[#221e22] shadow-[0_12px_30px_rgba(70,20,12,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(70,20,12,0.2)] sm:gap-5 sm:p-4"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#f0e9dd] sm:h-28 sm:w-28">
                <Image
                  src={image}
                  alt={name}
                  width={160}
                  height={160}
                  sizes="(max-width: 640px) 96px, 112px"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col self-stretch py-1">
                <h3 className="text-lg font-extrabold leading-tight text-[#8f2d22] sm:text-xl">
                  {name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-[#625b56]">
                  {description}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                  <span className="rounded-full bg-[#bb3b2b] px-3.5 py-1.5 text-sm font-extrabold text-white">
                    {price}
                  </span>
                  <span
                    className="whitespace-nowrap text-lg tracking-[0.08em] text-[#bb3b2b]"
                    aria-label={`Note : ${rating} sur 5`}
                  >
                    <span aria-hidden="true">
                      {"★".repeat(rating)}
                      <span className="text-[#d6cec7]">
                        {"☆".repeat(5 - rating)}
                      </span>
                    </span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaticMenuShowcase;
