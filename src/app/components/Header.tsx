"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaBars, FaCoffee, FaShoppingCart, FaTimes, FaUser } from "react-icons/fa";

const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/events", label: "Événements" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="relative z-50 border-b border-white/15 bg-gradient-to-r from-[#9f3024] via-[#bb3b2b] to-[#a83224] text-white shadow-[0_8px_24px_rgba(70,20,12,0.12)]">
      <div className="mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Café Antoine, accueil"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-lg transition-colors group-hover:bg-white/20">
            <FaCoffee aria-hidden="true" />
          </span>
          <span className="text-xl font-black tracking-tight sm:text-2xl">
            Café Antoine
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map(({ href, label }) => {
              const isActive =
                pathname === href || (href !== "/" && pathname.startsWith(href));

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="tel:+22954745696"
            className="hidden items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold transition-colors hover:bg-white/20 xl:flex"
          >
            +229 54 74 56 96
          </a>
          <Link
            href="/menu"
            aria-label="Voir le menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:bg-white/15 hover:text-white"
          >
            <FaShoppingCart aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            aria-label="Contacter Café Antoine"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/90 transition-colors hover:bg-white/15 hover:text-white sm:flex"
          >
            <FaUser aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/15 lg:hidden"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <FaTimes aria-hidden="true" />
            ) : (
              <FaBars aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-white/10 bg-[#fffaf3] px-5 py-4 text-[#221e22] shadow-lg lg:hidden"
        >
          <ul className="mx-auto flex max-w-[1500px] flex-col gap-1 sm:px-3">
            {navigation.map(({ href, label }) => {
              const isActive =
                pathname === href || (href !== "/" && pathname.startsWith(href));

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 font-semibold transition-colors ${
                      isActive
                        ? "bg-[#bb3b2b]/10 text-[#8f2d22]"
                        : "text-[#625b56] hover:bg-[#bb3b2b]/5 hover:text-[#8f2d22]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 border-t border-[#221e22]/10 pt-3 sm:hidden">
              <a
                href="tel:+22954745696"
                className="block rounded-xl px-4 py-3 font-bold text-[#8f2d22]"
              >
                +229 54 74 56 96
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
