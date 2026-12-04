import React from 'react';
import { useLanguage } from '../lib/i18n';
import { servicePages } from '../lib/servicePages';
import { CHEF_WHATSAPP_NUMBER } from '../lib/contactConfig';

type PageExtras = {
  image?: { src: string; srcMobile: string; width: number; height: number; altEn: string; altEs: string };
  waMessage?: { en: string; es: string };
};

interface ServiceLandingPageProps {
  page: (typeof servicePages)[number];
  onNavigate: (path: string) => void;
}

export function ServiceLandingPage({ page, onNavigate }: ServiceLandingPageProps) {
  const { lang } = useLanguage();
  const [title, intro] = page[lang];
  const details = lang === 'en' ? page.enDetails : page.esDetails;
  const href = (route: string) => (lang === 'es' ? `/es${route}` : route);
  const { image, waMessage } = page as PageExtras;
  const waHref = waMessage ? `https://wa.me/${CHEF_WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage[lang])}` : null;

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#0b2a2b] text-[#eef3f1]">
      <article className="mx-auto w-full max-w-5xl space-y-12 px-5 py-16 sm:px-8 sm:py-24">
        <header className={image ? 'grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]' : undefined}>
          <div className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ebd6ac]">Chef Franko Salgado</p>
          <h1 className="font-serif text-4xl font-light text-white sm:text-6xl">{title}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-[#c9d8d5]">{intro}</p>
          <a
            href={`${href('/reservar')}/`}
            onClick={e => go(e, href('/reservar'))}
            className="inline-block rounded-xl bg-gradient-to-r from-[#e2c48f] to-[#b89263] px-6 py-3 font-bold text-sm text-[#0b2a2b] shadow-md hover:brightness-110 transition-all"
          >
            {lang === 'en' ? 'Request a proposal' : 'Solicitar una propuesta'}
          </a>
          {waHref && (
            <a
              id="service-whatsapp-btn"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-xl border sm:ml-3 sm:mt-0 border-[#ebd6ac] px-6 py-3 font-bold text-sm text-[#ebd6ac] hover:bg-[#ebd6ac] hover:text-[#0b2a2b] transition-all"
            >
              {lang === 'en' ? 'Reserve on WhatsApp' : 'Reservar por WhatsApp'}
            </a>
          )}
          </div>
          {image && (
            <picture>
              <source media="(max-width: 640px)" srcSet={image.srcMobile} />
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt={lang === 'en' ? image.altEn : image.altEs}
                fetchPriority="high"
                className="w-full max-h-[70vh] rounded-3xl object-cover shadow-2xl aspect-[3/4]"
              />
            </picture>
          )}
        </header>
        <div className="grid gap-8 md:grid-cols-2">
          {details.map(([heading, copy]) => (
            <section key={heading} className="space-y-3 rounded-2xl border border-[#1d4e50] bg-[#0f3537] p-6">
              <h2 className="font-serif text-2xl font-light text-white">{heading}</h2>
              <p className="leading-relaxed text-[#c9d8d5]">{copy}</p>
            </section>
          ))}
        </div>
        <div className="flex flex-wrap gap-6">
          <a href={`${href('/menu')}/`} onClick={e => go(e, href('/menu'))} className="text-[#ebd6ac] underline hover:text-white transition-colors">{lang === 'en' ? 'Explore private chef menus' : 'Explorar menús de chef privado'}</a>
          <a href={`${href('/experiencias')}/`} onClick={e => go(e, href('/experiencias'))} className="text-[#ebd6ac] underline hover:text-white transition-colors">{lang === 'en' ? 'Explore all experiences' : 'Explorar todas las experiencias'}</a>
        </div>
      </article>
    </div>
  );
}
