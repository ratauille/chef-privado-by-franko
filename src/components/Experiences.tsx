import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

interface ExperiencesProps {
  onOpenQuote?: () => void;
  isFullView?: boolean;
}

const experienceImages = [
  {
    src: '/assets/banquete_gala_frente_al_mar-desktop.webp',
    srcSet: '/assets/banquete_gala_frente_al_mar-mobile.webp 480w, /assets/banquete_gala_frente_al_mar-desktop.webp 840w',
    sizes: '(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw',
    width: 840,
    height: 1120,
  },
  {
    src: '/assets/menu-banquete-real-dc1b563c.webp',
    srcSet: '/assets/menu-banquete-real-mobile-eafe0943.webp 480w, /assets/menu-banquete-real-640-1ea3ffba.webp 640w, /assets/menu-banquete-real-dc1b563c.webp 840w',
    sizes: '(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw',
    width: 840,
    height: 938,
  },
  {
    src: '/assets/cena-romantica-villa-500ae517.webp',
    srcSet: '/assets/cena-romantica-villa-mobile-c7e5e2f8.webp 480w, /assets/cena-romantica-villa-500ae517.webp 840w',
    sizes: '(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw',
    width: 840,
    height: 829,
  },
  {
    src: '/assets/ensalada-betabel-grupo-38b3ef44.webp',
    srcSet: '/assets/ensalada-betabel-grupo-mobile-634e6de2.webp 480w, /assets/ensalada-betabel-grupo-640-51e65d7d.webp 640w, /assets/ensalada-betabel-grupo-38b3ef44.webp 840w',
    sizes: '(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw',
    width: 840,
    height: 992,
  },
  {
    src: '/assets/menu-mar-y-mar-real-bd2aba83.webp',
    srcSet: '/assets/menu-mar-y-mar-real-mobile-b98ef094.webp 480w, /assets/menu-mar-y-mar-real-640-3bada806.webp 640w, /assets/menu-mar-y-mar-real-bd2aba83.webp 840w',
    sizes: '(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw',
    width: 840,
    height: 903,
  },
  {
    src: '/assets/IMG_1389.webp',
    srcSet: '/assets/IMG_1389-mobile.webp 480w, /assets/IMG_1389.webp 683w',
    sizes: '(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw',
    width: 683,
    height: 911,
  },
];

const experienceImageAlts = [
  'Luxury private banquet dish with edible flowers at a private dinner',
  'Contemporary Mexican plates with braised meat, mole, pickled onion and charred corn',
  'Table for two by the sea with roses, candles and a plated first course',
  'Heirloom beet salads with goat cheese plated for a group celebration',
  'Grilled Pacific shrimp with corn, baby carrot and edible flowers',
  'Plated course prepared during a private cooking session with Chef Franko',
];

export const Experiences: React.FC<ExperiencesProps> = ({ onOpenQuote, isFullView }) => {
  const { t } = useLanguage();

  return (
    <section id="experiencias" className={`py-24 bg-[#0b2a2b] text-[#eef3f1] border-b border-[#1d4e50]/80 ${isFullView ? 'min-h-[85vh]' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f3537] border border-[#e2c48f]/40 text-[#ebd6ac] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#e2c48f]" />
            <span>{t.experiences.badge}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-white">
            {t.experiences.title1} <span className="italic text-[#ebd6ac]">{t.experiences.title2}</span>
          </h1>
          <p className="mt-4 text-[#a9bfbc] text-base sm:text-lg leading-relaxed font-light">
            {t.experiences.subtitle}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.experiences.items.map((exp, i) => {
            const imgAsset = experienceImages[i] || experienceImages[0];
            return (
              <motion.article
                key={exp.title}
                className="rounded-3xl overflow-hidden bg-[#0f3537] border border-[#1d4e50]/90 flex flex-col hover:border-[#e2c48f]/40 transition-all shadow-xl group"
                {...(i < 3
                  ? {}
                  : {
                      initial: { opacity: 0, y: 20 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { delay: (i - 3) * 0.06 },
                    })}
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={imgAsset.src}
                    srcSet={imgAsset.srcSet}
                    sizes={imgAsset.sizes}
                    alt={experienceImageAlts[i] || experienceImageAlts[0]}
                    width={imgAsset.width}
                    height={imgAsset.height}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : undefined}
                    decoding="async"
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f3537] via-transparent to-transparent opacity-80" />
                </div>

                <div className="p-7 flex flex-col flex-1">
                  <h2 className="font-serif text-2xl font-light text-white group-hover:text-[#ebd6ac] transition-colors">
                    {exp.title}
                  </h2>
                  <p className="mt-3 text-[#a9bfbc] text-sm leading-relaxed flex-1 font-light">
                    {exp.desc}
                  </p>
                  <button
                    type="button"
                    onClick={onOpenQuote}
                    aria-label={`${exp.cta}: ${exp.title}`}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#e2c48f] via-[#ebd6ac] to-[#b89263] text-[#0b2a2b] font-bold text-xs uppercase tracking-wider shadow-md hover:brightness-110 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-[#e2c48f]"
                  >
                    <span>{exp.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
