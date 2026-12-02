import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Award, Utensils, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

interface ChefBioProps {
  onOpenQuote?: () => void;
  isFullView?: boolean;
}

export const ChefBio: React.FC<ChefBioProps> = ({ onOpenQuote, isFullView }) => {
  const { t, lang } = useLanguage();

  return (
    <section
      id="chef-franko"
      className={`py-24 bg-[#0a0a0a] text-stone-100 border-b border-stone-800/80 ${isFullView ? 'min-h-[85vh]' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Chef Portrait Image */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/assets/chef_franko_portrait-desktop.webp"
            srcSet="/assets/chef_franko_portrait-mobile.webp 540w, /assets/chef_franko_portrait-desktop.webp 960w"
            sizes="(max-width: 1024px) 92vw, 40vw"
            alt={lang === 'es' ? 'Retrato del Chef Franko Salgado' : 'Portrait of Chef Franko Salgado'}
            width={960}
            height={960}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-[520px] object-cover rounded-3xl border border-stone-800 shadow-2xl"
          />
        </motion.div>

        {/* Narrative & Pillars */}
        <motion.div
          className="lg:col-span-7 space-y-6"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181715] border border-[#c5a059]/40 text-[#d8b96d] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>{t.bio.badge}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
            {t.bio.title1} <span className="italic text-[#d8b96d]">{t.bio.title2}</span>
          </h1>

          <div className="space-y-4 text-stone-300 text-base sm:text-lg leading-relaxed font-light">
            <p>{t.bio.p1}</p>
            <p className="text-stone-400">{t.bio.p2}</p>
          </div>

          {/* Key Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-stone-800/80">
            <div className="p-4 rounded-2xl bg-[#141312] border border-stone-800">
              <Award className="w-5 h-5 text-[#c5a059] mb-2" />
              <h2 className="text-white text-xs font-bold">{lang === 'es' ? 'Formación Clásica' : 'Classical Training'}</h2>
              <p className="text-stone-400 text-[11px] mt-1">{lang === 'es' ? 'Le Cordon Bleu' : 'Le Cordon Bleu legacy'}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#141312] border border-stone-800">
              <Utensils className="w-5 h-5 text-[#c5a059] mb-2" />
              <h2 className="text-white text-xs font-bold">{lang === 'es' ? 'Pesca del Pacífico' : 'Local Provenance'}</h2>
              <p className="text-stone-400 text-[11px] mt-1">{lang === 'es' ? 'Producto 100% fresco diario' : 'Pacific catch & artisan farms'}</p>
            </div>
            <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-[#141312] border border-stone-800">
              <Sparkles className="w-5 h-5 text-[#c5a059] mb-2" />
              <h2 className="text-white text-xs font-bold">{lang === 'es' ? 'Discreción & Lujo' : 'Discreet Hospitality'}</h2>
              <p className="text-stone-400 text-[11px] mt-1">{lang === 'es' ? 'Servicio impecable en villa' : 'Seamless villa service'}</p>
            </div>
          </div>

          {/* TODO(Franko): credenciales reales — 1) años de experiencia. */}
          {/* TODO(Franko): credenciales reales — 2) hoteles/restaurantes donde ha trabajado. */}
          {/* Cuando Franko pase esos 2 datos, van aquí como 2 líneas visibles bajo los pilares. */}

          {onOpenQuote && (
            <div className="pt-4">
              <button
                type="button"
                onClick={onOpenQuote}
                aria-label={t.bio.cta}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#c5a059] via-[#d8b96d] to-[#9e7c33] text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all focus-visible:ring-2 focus-visible:ring-[#c5a059]"
              >
                <span>{t.bio.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
