import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone } from "react-icons/fi";

const quickLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Menu", href: "/menu" },
  { label: "Événements", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Café & pâtisseries",
  "Brunch & dîners",
  "Événements privés",
  "Livraison",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-10 overflow-hidden bg-[#020d1a] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.28em] text-[#e8a095]">
              Une table vous attend
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              Venez partager un bon moment.
            </h2>
          </div>
          <Link
            href="/contact"
            className="group flex w-fit items-center gap-3 rounded-full bg-[#bb3b2b] px-6 py-4 font-bold text-white transition duration-300 hover:bg-[#cf4b3a]"
          >
            Réserver une table
            <FiArrowUpRight
              aria-hidden="true"
              className="text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 py-12 md:px-10 lg:px-16 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr] lg:gap-x-20">
          <div>
            <Link href="/" className="inline-block text-3xl font-black">
              Café <span>Antoine</span>
            </Link>
            <p className="mt-5 max-w-sm leading-7 text-white/65">
              Plus qu&apos;un café : un lieu chaleureux où les saveurs, les rencontres
              et les bons moments se vivent ensemble.
            </p>

            <div className="mt-7 flex gap-3">
              {[
                {
                  label: "Facebook",
                  href: "https://www.facebook.com/cafeantoinebenin",
                  icon: FaFacebookF,
                },
                {
                  label: "Instagram",
                  href: "https://instagram.com/cafeantoinebenin?igshid=NGExMmI2YTkyZg==",
                  icon: FaInstagram,
                },
                {
                  label: "WhatsApp",
                  href: "https://wa.me/22954745696",
                  icon: FaWhatsapp,
                },
                {
                  label: "TikTok",
                  href: "https://www.tiktok.com/@cafeantoine?_t=8dhuz5IFmvm&_r=1",
                  icon: FaTiktok,
                },
              ].map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition duration-300 hover:border-[#bb3b2b] hover:bg-[#bb3b2b] hover:text-white"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-bold">Navigation</h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex text-white/65 transition-colors duration-300 hover:text-[#e58a7d]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-bold">Nos services</h2>
            <ul className="space-y-3 text-white/65">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#bb3b2b]" aria-hidden="true" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-lg font-bold">Nous contacter</h2>
            <ul className="space-y-4 text-white/65">
              <li>
                <a
                  href="https://maps.google.com/?q=Fidjross%C3%A8+Cotonou+Benin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <FiMapPin className="mt-1 shrink-0 text-[#d56858]" aria-hidden="true" />
                  Cotonou, Fidjrossè — Calavi
                </a>
              </li>
              <li>
                <a href="tel:+22954745696" className="flex items-center gap-3 transition-colors hover:text-white">
                  <FiPhone className="shrink-0 text-[#d56858]" aria-hidden="true" />
                  +229 54 74 56 96
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@cafe-antoine.com"
                  className="flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <FiMail className="shrink-0 text-[#d56858]" aria-hidden="true" />
                  contact@cafe-antoine.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiClock className="mt-1 shrink-0 text-[#d56858]" aria-hidden="true" />
                <span>
                  Tous les jours
                  <br />
                  08h00 – 23h00
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Café Antoine. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/contact" className="transition-colors hover:text-white">
              Mentions légales
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Confidentialité
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
