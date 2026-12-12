'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa';
import { MdSend } from 'react-icons/md';

type ContactForm = {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
  newsletter: boolean;
};

type FormStatus = {
  type: 'sending' | 'success' | 'error';
  message: string;
};

const initialFormData: ContactForm = {
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  sujet: 'question',
  message: '',
  newsletter: false,
};

const socials = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/cafeantoinebenin',
    icon: FaFacebookF,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/cafeantoinebenin?igshid=NGExMmI2YTkyZg==',
    icon: FaInstagram,
  },
  { label: 'WhatsApp', href: 'https://wa.me/22954745696', icon: FaWhatsapp },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@cafeantoine?_t=8dhuz5IFmvm&_r=1',
    icon: FaTiktok,
  },
];

const faqs = [
  {
    question: 'Comment réserver une table ?',
    answer:
      'Vous pouvez réserver une table par téléphone au +229 54 74 56 96, par email à reservation@cafeantoine.bj ou via notre formulaire de contact.',
  },
  {
    question: 'Proposez-vous des options végétariennes ?',
    answer:
      'Oui, nous proposons plusieurs options végétariennes dans notre menu. N’hésitez pas à demander à notre personnel pour plus de détails.',
  },
  {
    question: 'Peut-on organiser des événements privés ?',
    answer:
      'Absolument ! Nous proposons des services de restauration pour les événements privés et professionnels. Contactez-nous pour discuter de vos besoins spécifiques.',
  },
  {
    question: 'Acceptez-vous les cartes de crédit ?',
    answer:
      'Oui, nous acceptons les principales cartes de crédit ainsi que les paiements mobiles comme MTN Mobile Money et Moov Money.',
  },
];

const inputClassName =
  'w-full rounded-xl border border-[#221e22]/15 bg-white px-4 py-3 text-[#221e22] outline-none transition placeholder:text-[#8b817a] focus:border-[#bb3b2b] focus:ring-4 focus:ring-[#bb3b2b]/10';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactForm>(initialFormData);
  const [status, setStatus] = useState<FormStatus | null>(null);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const target = event.currentTarget;

    if (target.name === 'newsletter' && target instanceof HTMLInputElement) {
      setFormData((current) => ({ ...current, newsletter: target.checked }));
      return;
    }

    switch (target.name) {
      case 'nom':
      case 'prenom':
      case 'email':
      case 'telephone':
      case 'sujet':
      case 'message':
        setFormData((current) => ({ ...current, [target.name]: target.value }));
        break;
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus({ type: 'sending', message: 'Envoi en cours…' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message envoyé avec succès ! Nous vous répondrons bientôt.',
        });
        setFormData(initialFormData);
        return;
      }

      const errorData = (await response.json()) as { message?: string };
      setStatus({
        type: 'error',
        message: `Échec de l’envoi : ${errorData.message || 'Une erreur est survenue.'}`,
      });
    } catch (error) {
      console.error('Erreur lors de l’envoi du message :', error);
      setStatus({
        type: 'error',
        message: 'Échec de l’envoi du message. Veuillez réessayer plus tard.',
      });
    }
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#702219] via-[#8f2d22] to-[#bb3b2b] px-5 py-14 text-cream sm:px-8 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[420px] w-[420px] rounded-full border border-white/10 bg-white/[0.04]"
        />
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-white/70">
              Une question, une réservation ?
            </p>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Nous sommes
              <br />
              <span className="text-[#f6c6a9]">à votre écoute.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-7 text-white/85 sm:text-xl sm:leading-8">
              Nous sommes à votre écoute pour toutes vos questions, réservations
              ou suggestions.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_24px_60px_rgba(40,8,3,0.28)]">
            <Image
              src="/assets/images/cafe2.jpg"
              alt="Ambiance conviviale au Café Antoine"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-[#fffaf3] px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1280px] items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <aside className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(54,16,11,0.08)] sm:p-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#bb3b2b]">
              Passez nous voir
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#221e22] sm:text-4xl">
              Nos coordonnées
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#bb3b2b]/10 text-lg text-[#bb3b2b]">
                  <FaMapMarkerAlt aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-[#221e22]">Adresse</h3>
                  <a
                    href="https://maps.google.com/?q=Caf%C3%A9+Antoine+Cotonou"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block leading-6 text-[#766e68] transition-colors hover:text-[#bb3b2b]"
                  >
                    Cotonou Fidjrossè
                    <br />
                    Bénin, Calavi
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#bb3b2b]/10 text-lg text-[#bb3b2b]">
                  <FaPhoneAlt aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-[#221e22]">Téléphone</h3>
                  <a
                    href="tel:+22954745696"
                    className="mt-1 block text-[#766e68] transition-colors hover:text-[#bb3b2b]"
                  >
                    +229 54 74 56 96
                  </a>
                  <a
                    href="tel:+22965893214"
                    className="mt-1 block text-[#766e68] transition-colors hover:text-[#bb3b2b]"
                  >
                    +229 65 89 32 14
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#bb3b2b]/10 text-lg text-[#bb3b2b]">
                  <FaEnvelope aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-[#221e22]">Email</h3>
                  <a
                    href="mailto:contact@cafeantoine.bj"
                    className="mt-1 block break-all text-[#766e68] transition-colors hover:text-[#bb3b2b]"
                  >
                    contact@cafeantoine.bj
                  </a>
                  <a
                    href="mailto:reservation@cafeantoine.bj"
                    className="mt-1 block break-all text-[#766e68] transition-colors hover:text-[#bb3b2b]"
                  >
                    reservation@cafeantoine.bj
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#bb3b2b]/10 text-lg text-[#bb3b2b]">
                  <FaClock aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-[#221e22]">Horaires d’ouverture</h3>
                  <p className="mt-1 leading-6 text-[#766e68]">
                    Lundi - Vendredi : 13h00 - 00h00
                    <br />
                    Samedi - Dimanche : 13h00 - 00h00
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#221e22]/10 pt-6">
              <h3 className="mb-4 font-bold text-[#221e22]">Suivez-nous</h3>
              <div className="flex gap-3">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8f2d22] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#bb3b2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2d22] focus-visible:ring-offset-2"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="rounded-[1.75rem] bg-white p-6 shadow-[0_18px_50px_rgba(54,16,11,0.08)] sm:p-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#bb3b2b]">
              Écrivez-nous
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#221e22] sm:text-4xl">
              Envoyez-nous un message
            </h2>
            <p className="mt-3 leading-6 text-[#766e68]">
              Remplissez le formulaire et notre équipe vous répondra dès que possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="nom" className="mb-2 block text-sm font-semibold text-[#393431]">
                    Nom
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className={inputClassName}
                    placeholder="Votre nom"
                    autoComplete="family-name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="prenom" className="mb-2 block text-sm font-semibold text-[#393431]">
                    Prénom
                  </label>
                  <input
                    type="text"
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    className={inputClassName}
                    placeholder="Votre prénom"
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#393431]">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClassName}
                  placeholder="vous@exemple.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div>
                <label htmlFor="telephone" className="mb-2 block text-sm font-semibold text-[#393431]">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className={inputClassName}
                  placeholder="+229 ..."
                  autoComplete="tel"
                />
              </div>

              <div>
                <label htmlFor="sujet" className="mb-2 block text-sm font-semibold text-[#393431]">
                  Sujet
                </label>
                <select
                  id="sujet"
                  name="sujet"
                  value={formData.sujet}
                  onChange={handleChange}
                  className={inputClassName}
                >
                  <option value="question">Question générale</option>
                  <option value="reservation">Réservation</option>
                  <option value="evenement">Organisation d’événement</option>
                  <option value="reclamation">Réclamation</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-[#393431]">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`${inputClassName} resize-y`}
                  placeholder="Comment pouvons-nous vous aider ?"
                  required
                />
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#625b56]">
                <input
                  type="checkbox"
                  id="newsletter"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 accent-[#bb3b2b]"
                />
                <span>Je souhaite m’inscrire à la newsletter</span>
              </label>

              <button
                type="submit"
                disabled={status?.type === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8f2d22] px-5 py-3.5 font-bold text-white transition duration-200 hover:bg-[#bb3b2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f2d22] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
              >
                {status?.type === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
                <MdSend aria-hidden="true" className="text-lg" />
              </button>
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-3 text-center text-sm font-semibold ${
                    status.type === 'success'
                      ? 'bg-green-50 text-green-800'
                      : status.type === 'error'
                        ? 'bg-red-50 text-red-800'
                        : 'bg-[#f8eee5] text-[#8f2d22]'
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className="bg-[#8f2d22] px-5 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-6">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-white/70">
              Retrouvez-nous
            </p>
            <h2 className="text-3xl font-black text-cream sm:text-4xl">
              Notre emplacement
            </h2>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.2801362393534!2d2.3642543740448407!3d6.35777442506896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10235700343f7691%3A0x2574f97dcad1cc8!2sCaf%C3%A9%20Antoine!5e0!3m2!1sfr!2sbj!4v1743547239729!5m2!1sfr!2sbj"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full rounded-[1.75rem] shadow-[0_20px_50px_rgba(40,8,3,0.24)]"
            title="Localisation de Café Antoine"
          />
        </div>
      </section>

      <section className="bg-[#fffaf3] px-5 py-14 sm:px-8 md:py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-9 text-center sm:mb-12">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#bb3b2b]">
              Besoin d&apos;aide ?
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#221e22] sm:text-4xl">
              Questions fréquentes
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {faqs.map(({ question, answer }) => (
              <article
                key={question}
                className="rounded-2xl border border-[#221e22]/[0.06] bg-white p-6 shadow-[0_12px_30px_rgba(54,16,11,0.06)] sm:p-7"
              >
                <h3 className="text-lg font-extrabold leading-snug text-[#8f2d22] sm:text-xl">
                  {question}
                </h3>
                <p className="mt-3 leading-7 text-[#625b56]">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
