import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Camera, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { useFocusTrap } from '../hooks/useFocusTrap';

interface ArtGalleryProps {
  onOpenQuote?: () => void;
  isFullView?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  srcSet: string;
  sizes: string;
  alt: string;
  titleEn: string;
  titleEs: string;
  subtitleEn: string;
  subtitleEs: string;
  category: 'platos' | 'tecnica' | 'brigada' | 'eventos';
  aspect?: string;
  width: number;
  height: number;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: '1',
    src: '/assets/pescado-costra-zucchini-48191be0.webp',
    srcSet: '/assets/pescado-costra-zucchini-mobile-669cacea.webp 480w, /assets/pescado-costra-zucchini-48191be0.webp 616w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 620px',
    alt: 'Fish with a mini zucchini crust, romanesco and heirloom tomatoes by Chef Franko',
    titleEn: 'The Landscape Plate',
    titleEs: 'El Plato como Paisaje',
    subtitleEn: 'Author composition with heritage proteins and delicate emulsions',
    subtitleEs: 'Composición de autor con proteínas de origen y emulsiones',
    category: 'platos',
    aspect: 'md:col-span-2 md:row-span-2',
    width: 616,
    height: 665,
  },
  {
    id: '2',
    src: '/assets/IMG_1389.webp',
    srcSet: '/assets/IMG_1389-mobile.webp 480w, /assets/IMG_1389.webp 683w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Glazed roasted meat with vegetable purees and edible flowers on a white plate',
    titleEn: 'Product, Technique & Color',
    titleEs: 'Producto, Técnica & Color',
    subtitleEn: 'Glazed tenderloin and seasonal microgreens',
    subtitleEs: 'Corte de carne magra glaseada y brotes de temporada',
    category: 'platos',
    width: 683,
    height: 911,
  },
  {
    id: '3',
    src: '/assets/IMG_0305-desktop.webp',
    srcSet: '/assets/IMG_0305-mobile.webp 480w, /assets/IMG_0305-desktop.webp 683w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Chef Franko carefully plating a dish in a professional kitchen',
    titleEn: 'Chef Franko in Action',
    titleEs: 'Chef Franko en Acción',
    subtitleEn: 'Artisanal focus on every plated detail',
    subtitleEs: 'Enfoque artesanal en cada detalle del montaje',
    category: 'brigada',
    width: 683,
    height: 911,
  },
  {
    id: '4',
    src: '/assets/IMG_1823.webp',
    srcSet: '/assets/IMG_1823-mobile.webp 540w, /assets/IMG_1823-640-483bdf14.webp 640w, /assets/IMG_1823.webp 1215w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Elegant table setting prepared for a private villa dinner',
    titleEn: 'The Ritual of Table Hospitality',
    titleEs: 'El Ritual del Servicio',
    subtitleEn: 'Full table setting with fine china and crystal stemware',
    subtitleEs: 'Servicio de mesa con vajilla fina y cristalería de gala',
    category: 'eventos',
    width: 1215,
    height: 911,
  },
  {
    id: '5',
    src: '/assets/IMG_1767.webp',
    srcSet: '/assets/IMG_1767-mobile.webp 480w, /assets/IMG_1767.webp 683w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 620px',
    alt: 'Seasonal plated dish decorated with peas, edible flowers and delicate foam',
    titleEn: 'A Story in Every Course',
    titleEs: 'Una Historia en Cada Tiempo',
    subtitleEn: 'Crisp textures, floral accents and delicate ocean foam',
    subtitleEs: 'Texturas crocantes y espumas delicadas',
    category: 'platos',
    aspect: 'md:col-span-2',
    width: 683,
    height: 911,
  },
  {
    id: '6',
    src: '/assets/IMG_8021.webp',
    srcSet: '/assets/IMG_8021-mobile.webp 640w, /assets/IMG_8021.webp 1376w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Artistic dessert presented inside a blown sugar sphere',
    titleEn: 'Moments of Wonder',
    titleEs: 'El Momento de Asombro',
    subtitleEn: 'Avant-garde pastry artistry and blown sugar dome',
    subtitleEs: 'Pastelería de autor y vanguardia',
    category: 'platos',
    width: 1376,
    height: 774,
  },
  {
    id: '7',
    src: '/assets/IMG_0488-desktop.webp',
    srcSet: '/assets/IMG_0488-mobile.webp 540w, /assets/IMG_0488-640-203f6157.webp 640w, /assets/IMG_0488-desktop.webp 960w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Chef preparing fresh Pacific seafood with precise cutting technique',
    titleEn: 'Culinary Precision',
    titleEs: 'Precisión Culinaria',
    subtitleEn: 'Daily hand-selection of fresh Pacific seafood catch',
    subtitleEs: 'Selección rigurosa de producto fresco del Pacífico',
    category: 'tecnica',
    width: 960,
    height: 540,
  },
  {
    id: '8',
    src: '/assets/IMG_0489-desktop.webp',
    srcSet: '/assets/IMG_0489-mobile.webp 480w, /assets/IMG_0489-640-b7e797c7.webp 640w, /assets/IMG_0489-desktop.webp 783w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Close-up of a plated dish finished with organic microgreens',
    titleEn: 'Microgreens & Equilibrium',
    titleEs: 'Microgreens & Equilibrio',
    subtitleEn: 'Harmonious balance between texture, acidity and aesthetics',
    subtitleEs: 'Armonía entre textura, acidez y estética',
    category: 'tecnica',
    width: 783,
    height: 783,
  },
  {
    id: '9',
    src: '/assets/IMG_0493.webp',
    srcSet: '/assets/IMG_0493-mobile.webp 480w, /assets/IMG_0493-640-57c86009.webp 640w, /assets/IMG_0493.webp 783w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Chef carefully arranging sauces and modern culinary garnishes on a plate',
    titleEn: 'Geometry of Flavor',
    titleEs: 'Geometría del Sabor',
    subtitleEn: 'Handmade slow reductions and molecular flavor accents',
    subtitleEs: 'Reducciones artesanales y concentrados',
    category: 'tecnica',
    width: 783,
    height: 783,
  },
  {
    id: '10',
    src: '/assets/IMG_0495.webp',
    srcSet: '/assets/IMG_0495-mobile.webp 480w, /assets/IMG_0495-640-60495c43.webp 640w, /assets/IMG_0495.webp 765w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Chef searing ingredients in a hot pan over open flame',
    titleEn: 'Fire & Searing Technique',
    titleEs: 'Fuego & Temperatura',
    subtitleEn: 'High-temperature pan sear to lock in natural juices',
    subtitleEs: 'Sellado a alta temperatura para retener jugosidad',
    category: 'tecnica',
    width: 765,
    height: 783,
  },
  {
    id: '12',
    src: '/assets/private_chef_flatlay-desktop.webp',
    srcSet: '/assets/private_chef_flatlay-mobile.webp 480w, /assets/private_chef_flatlay-640-b63d77b0.webp 640w, /assets/private_chef_flatlay-desktop.webp 960w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Overhead view of a curated private dining table with plated dishes',
    titleEn: 'Complete Dining Experience',
    titleEs: 'Experiencia Culinaria Completa',
    subtitleEn: 'From curated market ingredients to effortless hosting',
    subtitleEs: 'De la selección de ingredientes hasta la sobremesa',
    category: 'eventos',
    width: 960,
    height: 960,
  },
  {
    id: '13',
    src: '/assets/img_0849.webp',
    srcSet: '/assets/img_0849-mobile.webp 480w, /assets/img_0849.webp 683w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Seared seafood plated with citrus puree, vanilla and a delicate sauce',
    titleEn: 'Citrus & Sea',
    titleEs: 'Cítricos y Mar',
    subtitleEn: 'A refined seafood composition with bright tropical notes',
    subtitleEs: 'Composición marina con notas tropicales y brillantes',
    category: 'platos',
    width: 683,
    height: 911,
  },
  {
    id: '14',
    src: '/assets/dessert_mint_sphere-desktop.webp',
    srcSet: '/assets/dessert_mint_sphere-mobile.webp 540w, /assets/dessert_mint_sphere-640-3147de21.webp 640w, /assets/dessert_mint_sphere-desktop.webp 1024w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Mint ice cream sphere with delicate dessert garnishes and fresh herbs',
    titleEn: 'Mint Garden',
    titleEs: 'Jardín de Menta',
    subtitleEn: 'Fresh herbs, color and delicate pastry textures',
    subtitleEs: 'Hierbas frescas, color y texturas de pastelería',
    category: 'platos',
    width: 1024,
    height: 603,
  },
  {
    id: '15',
    src: '/assets/dessert_chocolate_cone-desktop.webp',
    srcSet: '/assets/dessert_chocolate_cone-mobile.webp 540w, /assets/dessert_chocolate_cone-640-1dfc232a.webp 640w, /assets/dessert_chocolate_cone-desktop.webp 1024w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Modern dessert with a chocolate cone, fruit and crisp garnishes',
    titleEn: 'Cacao & Texture',
    titleEs: 'Cacao y Textura',
    subtitleEn: 'Playful pastry architecture with seasonal fruit accents',
    subtitleEs: 'Arquitectura de pastelería con fruta de temporada',
    category: 'platos',
    width: 1024,
    height: 559,
  },
  {
    id: '16',
    src: '/assets/postre_patrio.webp',
    srcSet: '/assets/postre_patrio-mobile.webp 480w, /assets/postre_patrio.webp 683w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Mexican-inspired signature dessert by Chef Franko with cream, berries and herbs',
    titleEn: 'Seasonal Celebration',
    titleEs: 'Celebración de Temporada',
    subtitleEn: 'A playful composition inspired by Mexican ingredients and color',
    subtitleEs: 'Composición inspirada en ingredientes y colores mexicanos',
    category: 'platos',
    width: 683,
    height: 911,
  },
  {
    id: '17',
    src: '/assets/paleta_de_chivo.webp',
    srcSet: '/assets/paleta_de_chivo-mobile.webp 480w, /assets/paleta_de_chivo.webp 683w',
    sizes: '(max-width: 639px) 92vw, (max-width: 767px) 46vw, 310px',
    alt: 'Roasted goat shoulder prepared by Chef Franko with seasonal garnish',
    titleEn: 'Slow-Roasted Goat',
    titleEs: 'Paleta de Chivo',
    subtitleEn: 'Slow cooking, depth of flavor and precise presentation',
    subtitleEs: 'Cocción lenta, profundidad de sabor y precisión',
    category: 'platos',
    width: 683,
    height: 911,
  },
];

export const ArtGallery: React.FC<ArtGalleryProps> = ({ onOpenQuote, isFullView = false }) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { t, lang } = useLanguage();
  const lightboxRef = useFocusTrap({ isOpen: selectedIndex !== null, onClose: () => setSelectedIndex(null) });

  const filteredItems =
    activeCategory === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  const displayedItems = isFullView ? filteredItems : filteredItems.slice(0, 8);

  const handleNext = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % displayedItems.length);
    }
  }, [selectedIndex, displayedItems.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + displayedItems.length) % displayedItems.length);
    }
  }, [selectedIndex, displayedItems.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <section
      id="galeria"
      className={`relative overflow-hidden bg-[#0b2a2b] py-24 text-white sm:py-32 border-b border-[#1d4e50]/80 ${
        isFullView ? 'min-h-[85vh]' : ''
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_15%,rgba(226,196,143,0.12),transparent_32%),radial-gradient(circle_at_90%_85%,rgba(255,255,255,0.03),transparent_30%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-12 text-center md:text-left max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e2c48f]/40 bg-[#0f3537] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#ebd6ac]">
            <Camera className="h-3.5 w-3.5 text-[#e2c48f]" />
            <span>{t.gallery.badge}</span>
          </div>

          <h1 className="font-serif text-4xl font-light leading-tight sm:text-5xl lg:text-6xl text-white">
            {t.gallery.title1} <span className="italic text-[#ebd6ac]">{t.gallery.title2}</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#a9bfbc] sm:text-lg font-light">
            {t.gallery.subtitle}
          </p>
        </motion.div>

        {/* Category Filters */}
        <h2 className="sr-only">{lang === 'es' ? 'Categorías de la Galería' : 'Gallery Categories'}</h2>
        <div className="mb-10 flex flex-wrap items-center justify-center md:justify-start gap-2">
          {[
            { id: 'todos', label: t.gallery.categories.todos },
            { id: 'platos', label: t.gallery.categories.platos },
            { id: 'tecnica', label: t.gallery.categories.tecnica },
            { id: 'brigada', label: t.gallery.categories.brigada },
            { id: 'eventos', label: t.gallery.categories.eventos },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveCategory(tab.id);
                setSelectedIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeCategory === tab.id
                  ? 'bg-[#e2c48f] text-[#0b2a2b] font-bold shadow-lg scale-105'
                  : 'bg-[#0f3537] text-[#a9bfbc] border border-[#1d4e50] hover:text-white hover:border-[#3f7476]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[220px] md:grid-cols-4">
          {displayedItems.map((item, index) => {
            const itemTitle = lang === 'es' ? item.titleEs : item.titleEn;
            const itemSubtitle = lang === 'es' ? item.subtitleEs : item.subtitleEn;

            return (
              <motion.div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl border border-[#1d4e50]/90 bg-[#0f3537] ${
                  item.aspect || ''
                }`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.01 }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="w-full h-full text-left relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2c48f] rounded-2xl overflow-hidden"
                >
                  <figure className="h-full w-full">
                    <img
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes={item.sizes}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105 group-hover:brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                    <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                      <div>
                        <span className="text-xs font-mono text-[#e2c48f] uppercase tracking-wider block">
                          {itemSubtitle}
                        </span>
                        <h2 className="font-serif text-lg sm:text-xl text-white font-medium">{itemTitle}</h2>
                      </div>
                      <div className="p-2 rounded-lg bg-[#1a1917] border border-[#e2c48f]/40 text-[#ebd6ac] shrink-0 group-hover:bg-[#e2c48f] group-hover:text-[#0b2a2b] transition-colors">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">{lang === 'es' ? 'Abrir imagen ampliada' : 'Open enlarged view'}</span>
                      </div>
                    </figcaption>
                  </figure>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Action Bar */}
        {!isFullView && (
          <motion.div
            className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-[#1d4e50]/80 pt-8 sm:flex-row"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="flex items-center gap-2 text-sm text-[#a9bfbc]">
              <Sparkles className="h-4 w-4 text-[#e2c48f]" />
              <span>
                {lang === 'es'
                  ? 'Tu residencia o villa puede ser nuestra próxima experiencia gastronómica.'
                  : 'Your private villa can be the setting for our next bespoke tasting experience.'}
              </span>
            </p>
            <div className="flex items-center gap-4">
              <a
                href="/galeria/"
                className="px-5 py-3 rounded-xl bg-[#0f3537] border border-[#2b6163] text-[#dce6e4] hover:text-white text-xs font-semibold transition-colors"
              >
                {lang === 'es'
                  ? `Ver Galería Completa (${GALLERY_ITEMS.length} fotos)`
                  : `View Full Gallery (${GALLERY_ITEMS.length} photos)`}
              </a>
              {onOpenQuote && (
                <button
                  onClick={onOpenQuote}
                  className="rounded-xl bg-gradient-to-r from-[#e2c48f] via-[#ebd6ac] to-[#b89263] px-6 py-3 text-xs font-bold text-[#0b2a2b] transition hover:brightness-110 shadow-lg active:scale-95"
                >
                  {t.gallery.cta}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && displayedItems[selectedIndex] && (
          <motion.div
            ref={lightboxRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-item-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md outline-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label={lang === 'es' ? 'Cerrar ventana emergente' : 'Close image dialog'}
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-[#0f3537]/90 text-[#c9d8d5] hover:text-white border border-[#2b6163] hover:border-[#e2c48f] transition-colors focus-visible:ring-2 focus-visible:ring-[#e2c48f]"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label={lang === 'es' ? 'Imagen anterior' : 'Previous image'}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-[#0f3537]/90 text-[#c9d8d5] hover:text-white border border-[#2b6163] hover:border-[#e2c48f] transition-colors focus-visible:ring-2 focus-visible:ring-[#e2c48f]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={lang === 'es' ? 'Siguiente imagen' : 'Next image'}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-[#0f3537]/90 text-[#c9d8d5] hover:text-white border border-[#2b6163] hover:border-[#e2c48f] transition-colors focus-visible:ring-2 focus-visible:ring-[#e2c48f]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={displayedItems[selectedIndex].id}
              className="max-w-4xl w-full bg-[#0f3537] border border-[#1d4e50] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="md:w-2/3 bg-black flex items-center justify-center relative max-h-[70vh]">
                <img
                  src={displayedItems[selectedIndex].src}
                  srcSet={displayedItems[selectedIndex].srcSet}
                  sizes="(max-width: 768px) 92vw, 60vw"
                  alt={displayedItems[selectedIndex].alt}
                  width={displayedItems[selectedIndex].width}
                  height={displayedItems[selectedIndex].height}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="md:w-1/3 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#e2c48f] block mb-1">
                    {displayedItems[selectedIndex].category}
                  </span>
                  <h2 id="lightbox-item-title" className="font-serif text-2xl font-bold text-white mb-2">
                    {lang === 'es'
                      ? displayedItems[selectedIndex].titleEs
                      : displayedItems[selectedIndex].titleEn}
                  </h2>
                  <p className="text-[#a9bfbc] text-sm font-light leading-relaxed">
                    {lang === 'es'
                      ? displayedItems[selectedIndex].subtitleEs
                      : displayedItems[selectedIndex].subtitleEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1d4e50] flex items-center justify-between">
                  <span className="text-xs text-[#8fa8a5] font-mono">
                    {selectedIndex + 1} / {displayedItems.length}
                  </span>
                  {onOpenQuote && (
                    <button
                      onClick={() => {
                        setSelectedIndex(null);
                        onOpenQuote();
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#e2c48f] to-[#b89263] text-[#0b2a2b] font-bold text-xs shadow-md active:scale-95"
                    >
                      {t.gallery.cta}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
