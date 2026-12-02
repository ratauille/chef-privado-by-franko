import React from 'react';
import { ArrowRight, Calendar, Camera, CheckCircle2, MapPin, MessageCircle, Sparkles, Utensils } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { DESTINATION_IMAGES } from '../lib/destinationImages';
import { chefWhatsAppUrl } from '../lib/leadFallback';

interface LocationLandingPageProps {
  locationKey: 'puntaMita' | 'nuevoNayarit' | 'puertoVallarta';
  onOpenQuote: () => void;
  onNavigate: (path: string) => void;
}

export const LocationLandingPage: React.FC<LocationLandingPageProps> = ({
  locationKey,
  onOpenQuote,
  onNavigate,
}) => {
  const { lang, t } = useLanguage();
  const loc = t.locations[locationKey];
  const media = DESTINATION_IMAGES[locationKey];
  const heroImg = media.heroBeach;
  const waHref = chefWhatsAppUrl(loc.whatsappText);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const experiencesHref = '/experiencias/';
  const menuHref = '/menu/';
  const bioHref = '/chef-franko/';
  const galleryHref = '/galeria/';
  const reservarHref = '/reservar/';
  const otherLocationHref =
    locationKey === 'puntaMita'
      ? '/private-chef-nuevo-nayarit/'
      : locationKey === 'nuevoNayarit'
      ? '/private-chef-punta-mita/'
      : '/private-chef-punta-mita/';

  return (
    <div className="bg-[#0b2a2b] text-[#eef3f1]">
      {/* Hero Section with Beach Header Photo */}
      <section className="relative overflow-hidden border-b border-[#153f42]/40 bg-[#082528] py-16 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,119,120,0.22),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(155,27,48,0.14),transparent_45%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#9b1b30]/60 text-white text-xs font-semibold uppercase tracking-[0.18em]">
              <span className="h-2 w-2 rounded-full bg-[#c8233c]" aria-hidden="true" />
              <Sparkles className="w-3.5 h-3.5 text-[#f3dca2]" />
              <span>{loc.badge}</span>
            </div>

            <div className="space-y-3">
              <p className="font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#9ed3cf]">
                {loc.h1Eyebrow}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-[1.06]">
                {loc.h1Title}
              </h1>
            </div>

            <p className="text-[#dce6e4] text-base sm:text-lg leading-relaxed font-light max-w-2xl">
              {loc.subtitle}
            </p>
            <p className="inline-flex items-center rounded-full border border-[#ebd6ac]/60 bg-black/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#f1dfae]">
              {t.hero.priceFrom}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-4">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white text-[#102f33] hover:bg-[#f0f5f4] font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all border border-white"
              >
                <Calendar className="w-4 h-4 text-[#9b1b30]" />
                <span>{loc.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 text-[#0b6668]" />
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0b2a2b] font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{loc.ctaWhatsapp}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#0d3538]">
              <img
                src={heroImg.src}
                srcSet={heroImg.srcSet}
                sizes={heroImg.sizes}
                alt={lang === 'es' ? heroImg.altEs : heroImg.altEn}
                width={heroImg.width}
                height={heroImg.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-72 sm:h-96 object-cover"
              />
              <figcaption className="p-4 sm:p-5 bg-[#0a272a] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#dce6e4]">
                <span className="inline-flex items-center gap-2 font-semibold text-[#cfe8e4]">
                  <MapPin className="w-4 h-4 text-[#e04f63] shrink-0" />
                  {locationKey === 'puntaMita'
                    ? 'Punta Mita · Litibú · Kupuri · Riviera Nayarit'
                    : locationKey === 'nuevoNayarit'
                    ? 'Nuevo Nayarit · Nuevo Vallarta · Flamingos · Bucerías'
                    : 'Puerto Vallarta · Zona Romántica · Malecón · Bahía de Banderas'}
                </span>
                {(heroImg.captionEn || heroImg.captionEs) && (
                  <span className="text-[11px] text-[#a9bfbc]">
                    {lang === 'es' ? heroImg.captionEs : heroImg.captionEn}
                  </span>
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-[#0b2a2b] text-[#eef3f1] border-b border-[#1d4e50]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e04f63]">
              {locationKey === 'nuevoNayarit'
                ? lang === 'es'
                  ? 'Comidas Familiares y Grupos'
                  : 'Family & Group Dining'
                : lang === 'es'
                ? 'Cenas en Villa y Celebraciones'
                : 'Villa Dinners & Celebrations'}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white">
              {loc.highlightsTitle}
            </h2>
            <p className="text-[#c9d8d5] text-base sm:text-lg font-light leading-relaxed">
              {loc.highlightsSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {loc.highlights.map(item => (
              <article
                key={item.title}
                className="p-7 rounded-3xl bg-[#0f3537] border border-[#1d4e50] shadow-[0_18px_50px_rgba(0,0,0,0.4)] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#134143] border border-[#2b6163] flex items-center justify-center text-[#ebd6ac]">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-light text-white">{item.title}</h3>
                  <p className="text-[#c9d8d5] text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
                <div className="pt-2">
                  <a
                    href={experiencesHref}
                    onClick={e => go(e, experiencesHref)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#ebd6ac] hover:text-white transition-colors"
                  >
                    <span>{lang === 'es' ? 'Ver formatos de experiencia' : 'Explore experience formats'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Short 3-Photo Culinary & Table Gallery (Lazy-loaded below the fold) */}
      <section className="py-20 bg-[#0d3538] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#cfe8e4]">
                <Camera className="w-4 h-4 text-[#e04f63]" />
                <span>
                  {lang === 'es' ? 'Galería de la Experiencia' : 'Culinary & Table Gallery'}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
                {locationKey === 'nuevoNayarit'
                  ? lang === 'es'
                    ? 'Platos de Temporada para Compartir en Familia o Grupo'
                    : 'Seasonal Courses for Family & Group Gatherings'
                  : lang === 'es'
                  ? 'Emplatado de Autor y Servicio en tu Villa'
                  : 'Author Plating & In-Villa Table Service'}
              </h2>
            </div>
            <a
              href={galleryHref}
              onClick={e => go(e, galleryHref)}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#cfe8e4] hover:text-white"
            >
              <span>{lang === 'es' ? 'Ver galería completa' : 'View full gallery'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {media.gallery.map(photo => (
              <figure
                key={photo.src}
                className="group rounded-3xl overflow-hidden bg-[#082528] border border-white/15 shadow-xl flex flex-col"
              >
                <div className="h-72 overflow-hidden bg-[#061c1e]">
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes={photo.sizes}
                    alt={lang === 'es' ? photo.altEs : photo.altEn}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                {(photo.captionEn || photo.captionEs) && (
                  <figcaption className="p-5 text-sm text-[#cfe8e4] font-light border-t border-white/10">
                    {lang === 'es' ? photo.captionEs : photo.captionEn}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Logistics & Full-Service Details */}
      <section className="py-20 bg-[#0b2a2b] border-b border-[#1d4e50]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ebd6ac]">
              {loc.logisticsBadge}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white leading-tight">
              {loc.logisticsTitle}
            </h2>
            <p className="text-[#c9d8d5] text-base leading-relaxed font-light">
              {loc.logisticsIntro}
            </p>

            <div className="space-y-4 pt-2">
              {loc.logisticsItems.map(item => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#0f3537] border border-[#1d4e50] space-y-2"
                >
                  <h3 className="font-serif text-xl text-white font-medium">{item.title}</h3>
                  <p className="text-[#c9d8d5] text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl bg-[#0f3537] border border-[#1d4e50] space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-white">
              {loc.areasTitle}
            </h2>
            <p className="text-[#c9d8d5] text-sm leading-relaxed font-light">{loc.areasCopy}</p>
            <ul className="space-y-3">
              {loc.areasList.map(area => (
                <li key={area} className="flex items-start gap-3 text-sm text-[#dce6e4]">
                  <CheckCircle2 className="w-4 h-4 text-[#e2c48f] shrink-0 mt-0.5" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#1d4e50] space-y-3 text-xs">
              <p className="text-[#a9bfbc] uppercase tracking-wider font-semibold">
                {lang === 'es' ? 'Enlaces relacionados' : 'Related pages'}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={experiencesHref}
                  onClick={e => go(e, experiencesHref)}
                  className="px-3.5 py-2 rounded-lg bg-[#134143] border border-[#2b6163] text-[#dce6e4] hover:border-[#e2c48f]"
                >
                  {t.nav.experiences}
                </a>
                <a
                  href={menuHref}
                  onClick={e => go(e, menuHref)}
                  className="px-3.5 py-2 rounded-lg bg-[#134143] border border-[#2b6163] text-[#dce6e4] hover:border-[#e2c48f]"
                >
                  {lang === 'es' ? 'Menús' : 'Menus'}
                </a>
                <a
                  href={bioHref}
                  onClick={e => go(e, bioHref)}
                  className="px-3.5 py-2 rounded-lg bg-[#134143] border border-[#2b6163] text-[#dce6e4] hover:border-[#e2c48f]"
                >
                  {t.nav.chefFranko}
                </a>
                <a
                  href={galleryHref}
                  onClick={e => go(e, galleryHref)}
                  className="px-3.5 py-2 rounded-lg bg-[#134143] border border-[#2b6163] text-[#dce6e4] hover:border-[#e2c48f]"
                >
                  {t.nav.gallery}
                </a>
                <a
                  href={otherLocationHref}
                  onClick={e => go(e, otherLocationHref)}
                  className="px-3.5 py-2 rounded-lg bg-[#134143] border border-[#2b6163] text-[#ebd6ac] hover:border-[#e2c48f]"
                >
                  {locationKey === 'puntaMita'
                    ? lang === 'es'
                      ? 'Chef Privado en Nuevo Nayarit'
                      : 'Private Chef in Nuevo Nayarit'
                    : lang === 'es'
                    ? 'Chef Privado en Punta Mita'
                    : 'Private Chef in Punta Mita'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#0b2a2b] border-b border-[#1d4e50]/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white text-center">
            {loc.faqTitle}
          </h2>
          <div className="mt-10 space-y-4">
            {loc.faqs.map(faq => (
              <div
                key={faq.q}
                className="p-6 rounded-2xl bg-[#0f3537] border border-[#1d4e50] space-y-2"
              >
                <h3 className="font-serif text-xl text-white">{faq.q}</h3>
                <p className="text-[#c9d8d5] text-sm leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#082528] text-center border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#cfe8e4]">
            {locationKey === 'puntaMita'
              ? 'Punta Mita · Riviera Nayarit'
              : locationKey === 'nuevoNayarit'
              ? 'Nuevo Nayarit · Riviera Nayarit'
              : 'Puerto Vallarta · Jalisco'}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
            {loc.finalTitle}
          </h2>
          <p className="text-[#dce6e4] text-base sm:text-lg font-light">{loc.finalSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenQuote}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-white text-[#102f33] hover:bg-[#f0f5f4] font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
            >
              <Calendar className="w-4 h-4 text-[#9b1b30]" />
              <span>{loc.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 text-[#0b6668]" />
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0b2a2b] font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{loc.ctaWhatsapp}</span>
            </a>
            <a
              href={reservarHref}
              onClick={e => go(e, reservarHref)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-white/30 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <span>{lang === 'es' ? 'Formulario completo' : 'Full booking page'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
