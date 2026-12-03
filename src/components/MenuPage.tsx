import React, { useEffect, useState } from 'react';
import { MessageCircle, Search, Users } from 'lucide-react';
import { CHEF_WHATSAPP_NUMBER } from '../lib/leadFallback';
import {
  FX_MXN_PER_USD,
  MINIMUM_PER_SERVICE_USD,
  ROMANTIC_DINNER_PRICE_USD,
  TIER_PRICES_USD,
} from '../lib/contactConfig';
import { useLanguage } from '../lib/i18n';

type TierId = 'essential' | 'signature' | 'chefsTable';

const TIER_ORDER: TierId[] = ['essential', 'signature', 'chefsTable'];

const TIERS: Record<TierId, { name: string; blurb: string; blurbEn: string }> = {
  essential: {
    name: 'Essential',
    blurb: 'Un menú relajado, ideal para la llegada o las veladas familiares.',
    blurbEn: 'A relaxed menu, ideal for arrival or family evenings.',
  },
  signature: {
    name: 'Signature',
    blurb: 'El menú de autor del chef.',
    blurbEn: "The chef's author menu.",
  },
  chefsTable: {
    name: "Chef's Table",
    blurb: 'Producto premium — camarón, pulpo y mariscos del Pacífico — con servicio completo.',
    blurbEn: 'Premium product — shrimp, octopus and Pacific seafood — with full service.',
  },
};

type Menu = {
  id: string;
  title: string;
  titleEn: string;
  tier: TierId;
  description: string;
  descriptionEn: string;
  cuisines: string[];
  cuisineLabels: string[];
  image?: string;
  imageSrcSet?: string;
  imageAltEn?: string;
  imageAlt?: string;
};

const menus: Menu[] = [
  {
    id: 'menu-temporada',
    title: 'Seasonal Table',
    titleEn: 'Seasonal Table',
    tier: 'essential',
    description: 'Pesca del Pacífico y productos de temporada con mole negro y vegetales frescos.',
    descriptionEn: 'Pacific catch and seasonal produce with black mole and fresh vegetables.',
    cuisines: ['mediterranean', 'local', 'seafood'],
    cuisineLabels: ['Mediterránea', 'Local', 'Mariscos'],
    image: '/assets/menu-temporada-real-9c9c6bb2.webp',
    imageSrcSet: '/assets/menu-temporada-real-mobile-93762f0e.webp 480w, /assets/menu-temporada-real-640-fa154a83.webp 640w, /assets/menu-temporada-real-9c9c6bb2.webp 840w',
    imageAlt: 'Flor de calabaza rellena sobre mole negro, emplatada por el Chef Franko',
    imageAltEn: 'Stuffed squash blossom over black mole, plated by Chef Franko',
  },
  {
    id: 'chef-casual',
    title: "Chef's Casual Table",
    titleEn: "Chef's Casual Table",
    tier: 'essential',
    description: 'Una cena relajada del chef para compartir en la villa.',
    descriptionEn: 'A relaxed chef-prepared dinner to share at the villa.',
    cuisines: ['chefs-special', 'mediterranean'],
    cuisineLabels: ['Especial del Chef', 'Mediterránea'],
    image: '/assets/ensalada-betabel-grupo-38b3ef44.webp',
    imageSrcSet: '/assets/ensalada-betabel-grupo-mobile-634e6de2.webp 480w, /assets/ensalada-betabel-grupo-640-51e65d7d.webp 640w, /assets/ensalada-betabel-grupo-38b3ef44.webp 840w',
    imageAlt: 'Ensaladas de betabel de colores con queso de cabra y brotes, emplatadas para un grupo',
    imageAltEn: 'Heirloom beet salads with goat cheese and sprouts, plated for a group',
  },
  {
    id: 'birthday-chef',
    title: 'Banquete de Cumpleaños',
    titleEn: 'Birthday Feast',
    tier: 'essential',
    description: 'Lomo relleno y ensalada de manzana para una celebración festiva.',
    descriptionEn: 'Stuffed pork loin and apple salad for a festive celebration.',
    cuisines: ['italian', 'chefs-special', 'mediterranean'],
    cuisineLabels: ['Italiana', 'Especial del Chef', 'Mediterránea'],
    image: '/assets/menu-banquete-real-dc1b563c.webp',
    imageSrcSet: '/assets/menu-banquete-real-mobile-eafe0943.webp 480w, /assets/menu-banquete-real-640-1ea3ffba.webp 640w, /assets/menu-banquete-real-dc1b563c.webp 840w',
    imageAlt: 'Platos de carne con cebolla encurtida y elote asado listos para servir',
    imageAltEn: 'Plates of grilled meat with pickled onion and charred corn ready to serve',
  },
  {
    id: 'vegano-gourmet',
    title: 'Garden Table',
    titleEn: 'Garden Table',
    tier: 'essential',
    description: 'Degustación vegetal con aguacate, pepino y verduras de temporada.',
    descriptionEn: 'Plant-based tasting with avocado, cucumber and seasonal vegetables.',
    cuisines: ['chefs-special'],
    cuisineLabels: ['Especial del Chef'],
    image: '/assets/menu-vegano-gourmet-7b2d60ab.webp',
    imageSrcSet: '/assets/menu-vegano-gourmet-mobile-e4774c63.webp 480w, /assets/menu-vegano-gourmet-640-5a95e1b4.webp 640w, /assets/menu-vegano-gourmet-7b2d60ab.webp 840w',
    imageAlt: 'Plato vegano gourmet con aguacate, pepino enrollado y cebolla morada',
  },
  {
    id: 'molcajetes-mariscos',
    title: 'Molcajetes de mariscos',
    titleEn: 'Seafood Molcajetes',
    tier: 'signature',
    description: 'Camarón, mejillón y pulpo servidos en molcajete caliente.',
    descriptionEn: 'Shrimp, mussels and octopus served in a hot molcajete.',
    cuisines: ['chefs-special', 'local', 'seafood'],
    cuisineLabels: ['Especial del Chef', 'Local'],
    image: '/assets/menu-molcajetes-real-9afaed27.webp',
    imageSrcSet: '/assets/menu-molcajetes-real-mobile-31cd8109.webp 480w, /assets/menu-molcajetes-real-640-c51fa843.webp 640w, /assets/menu-molcajetes-real-9afaed27.webp 840w',
    imageAlt: 'Caldo cremoso de mariscos con elote, cilantro y flores comestibles',
    imageAltEn: 'Creamy seafood broth with corn, cilantro and edible flowers',
  },
  {
    id: 'signature-tasting',
    title: 'Signature Tasting Menu',
    titleEn: 'Signature Tasting Menu',
    tier: 'signature',
    description: 'Degustación emplatada con espumas y técnica francesa.',
    descriptionEn: 'A plated tasting menu featuring foams and French technique.',
    cuisines: ['french', 'chefs-special', 'seafood'],
    cuisineLabels: ['Francesa', 'Especial del Chef', 'Mariscos'],
    image: '/assets/menu-signature-tasting-2de9da85.webp',
    imageSrcSet: '/assets/menu-signature-tasting-mobile-6a792c37.webp 480w, /assets/menu-signature-tasting-640-1f87e1d2.webp 640w, /assets/menu-signature-tasting-2de9da85.webp 840w',
    imageAlt: 'Crema emplatada con espuma durante un servicio de degustación',
  },
  {
    id: 'menu-adelaida',
    title: 'Tierra y Brasas',
    titleEn: 'Earth & Ember',
    tier: 'signature',
    description: 'Corte de res a la brasa con tuétano rostizado, puré y ejotes.',
    descriptionEn: 'Grilled beef with roasted bone marrow, purée and green beans.',
    cuisines: ['chefs-special', 'local', 'fusion'],
    cuisineLabels: ['Especial del Chef', 'Local', 'Fusión'],
    image: '/assets/res-tuetano-ejotes-d598575c.webp',
    imageSrcSet: '/assets/res-tuetano-ejotes-mobile-69a9911b.webp 480w, /assets/res-tuetano-ejotes-640-e85237a9.webp 640w, /assets/res-tuetano-ejotes-d598575c.webp 840w',
    imageAlt: 'Corte de res a la brasa con tuétano rostizado, puré y ejotes',
    imageAltEn: 'Grilled beef with roasted bone marrow, purée and green beans',
  },
  {
    id: 'costilla-oaxaquena',
    title: 'Costilla Oaxaqueña',
    titleEn: 'Oaxacan Short Rib',
    tier: 'signature',
    description: 'Costilla de res braseada con mole negro oaxaqueño y plátano macho machacado.',
    descriptionEn: 'Slow-braised short rib with Oaxacan black mole and mashed ripe plantains.',
    cuisines: ['chefs-special', 'local'],
    cuisineLabels: ['Especial del Chef', 'Local'],
    image: '/assets/menu-costilla-oaxaquena-617fa4c7.webp',
    imageSrcSet: undefined,
    imageAlt: 'Costilla de res braseada con mole negro sobre puré de plátano macho, emplatada por el Chef Franko',
    imageAltEn: 'Braised short rib with black mole over mashed plantain, plated by Chef Franko',
  },
  {
    id: 'bouillabaisse-mariscos',
    title: 'Bouillabaisse de Mariscos',
    titleEn: 'Seafood Bouillabaisse',
    tier: 'signature',
    description: 'Caldo de mariscos con mejillones y hierbas frescas, servido en tazón.',
    descriptionEn: 'Seafood broth with mussels and fresh herbs, served in a bowl.',
    cuisines: ['seafood'],
    cuisineLabels: ['Mariscos'],
    image: '/assets/menu-molcajetes-video-535846de.webp',
    imageSrcSet: '/assets/menu-molcajetes-video-mobile-3f6c3b8e.webp 480w, /assets/menu-molcajetes-video-640-0bc854d8.webp 640w, /assets/menu-molcajetes-video-535846de.webp 720w',
    imageAlt: 'Caldo de mariscos con mejillones y hierbas frescas servido en tazón',
    imageAltEn: 'Seafood broth with mussels and fresh herbs served in a bowl',
  },
  {
    id: 'mar-y-mar',
    title: 'Pacific Sea & Sea',
    titleEn: 'Pacific Sea & Sea',
    tier: 'chefsTable',
    description: 'Camarones a la parrilla con elote, zanahoria baby y flores comestibles.',
    descriptionEn: 'Grilled shrimp with corn, baby carrot and edible flowers.',
    cuisines: ['seafood'],
    cuisineLabels: ['Mariscos/Pescados'],
    image: '/assets/menu-mar-y-mar-real-bd2aba83.webp',
    imageSrcSet: '/assets/menu-mar-y-mar-real-mobile-b98ef094.webp 480w, /assets/menu-mar-y-mar-real-640-3bada806.webp 640w, /assets/menu-mar-y-mar-real-bd2aba83.webp 840w',
    imageAlt: 'Camarones con elote, zanahoria baby y flor comestible en plato pincelado',
    imageAltEn: 'Shrimp with corn, baby carrot and an edible flower on a brushstroke plate',
  },
  {
    id: 'menu-fusion',
    title: "Fusion Chef's Table",
    titleEn: "Fusion Chef's Table",
    tier: 'chefsTable',
    description: 'Selección del chef con sabores de fusión.',
    descriptionEn: "Chef's selection with fusion flavors.",
    cuisines: ['fusion'],
    cuisineLabels: ['Fusión'],
    image: '/assets/menu-fusion-f5891922.webp',
    imageSrcSet: '/assets/menu-fusion-mobile-333341be.webp 480w, /assets/menu-fusion-640-796d0671.webp 640w, /assets/menu-fusion-f5891922.webp 840w',
    imageAlt: 'Rollo vegetal en caldo con chícharos, elote y palmito',
  },
  {
    id: 'el-patasalada',
    title: 'Pulpo del Pacífico',
    titleEn: 'Pacific Octopus',
    tier: 'chefsTable',
    description: 'Pulpo con espuma ligera, jitomate confitado y brotes frescos.',
    descriptionEn: 'Octopus with a light foam, confit tomato and fresh microgreens.',
    cuisines: ['seafood', 'fusion'],
    cuisineLabels: ['Mariscos', 'Fusión'],
    image: '/assets/menu-tataki-real-639c6c0b.webp',
    imageSrcSet: '/assets/menu-tataki-real-mobile-1ead2b5d.webp 480w, /assets/menu-tataki-real-640-e25ce9fd.webp 640w, /assets/menu-tataki-real-639c6c0b.webp 840w',
    imageAlt: 'Pulpo con espuma ligera y brotes frescos',
    imageAltEn: 'Octopus with a light foam and fresh microgreens',
  },
];

const ROMANTIC_DINNER = {
  title: 'Romantic Dinner for Two',
  titleEs: 'Cena Romántica para Dos',
  description: 'Cena privada de cinco tiempos para dos en su villa.',
  descriptionEn: 'A five-course private dinner for two in your villa.',
};

const cuisineOptions = [
  ['chefs-special', 'Especial del Chef / Chef’s Special'],
  ['seafood', 'Mariscos / Pescados / Seafood'],
  ['mediterranean', 'Mediterránea / Mediterranean'],
  ['local', 'Local'],
  ['fusion', 'Fusión / Fusion'],
  ['italian', 'Italiana / Italian'],
  ['french', 'Francesa / French'],
  ['japanese', 'Japonesa / Japanese'],
];

const cuisineLabelsEn: Record<string, string> = {
  'Mediterránea': 'Mediterranean',
  'Mariscos': 'Seafood',
  'Especial del Chef': "Chef's Special",
  'Italiana': 'Italian',
  'Francesa': 'French',
  'Mariscos/Pescados': 'Seafood / Fish',
  'Japonesa': 'Japanese',
  'Fusión': 'Fusion',
};

function getInitialCuisine() {
  if (typeof window === 'undefined') return 'all';
  const requestedCuisine = new URLSearchParams(window.location.search).get('cuisine');
  return cuisineOptions.some(([value]) => value === requestedCuisine) ? requestedCuisine! : 'all';
}

function getInitialTier(): 'all' | TierId {
  if (typeof window === 'undefined') return 'all';
  const requestedTier = new URLSearchParams(window.location.search).get('tier');
  return TIER_ORDER.includes(requestedTier as TierId) ? requestedTier as TierId : 'all';
}

function formatMXN(amount: number) {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount);
}

const whatsappNumber = CHEF_WHATSAPP_NUMBER;

function getWhatsAppLink(menu: Menu, lang: string) {
  const priceUsd = TIER_PRICES_USD[menu.tier];
  const message =
    lang === 'en'
      ? `Hi Chef Franko, I'd like to book the ${menu.titleEn} menu (from US$${priceUsd} per person, for 2 to 20 guests). Do you have availability?`
      : `Hola Chef Franko, me interesa reservar el menú ${menu.title} (desde US$${priceUsd} por persona, de 2 a 20 personas). ¿Tienen disponibilidad?`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getRomanticWhatsAppLink(lang: string) {
  const message =
    lang === 'en'
      ? `Hi Chef Franko, I'm interested in the Romantic Dinner for Two at US$${ROMANTIC_DINNER_PRICE_USD} per couple. Do you have availability?`
      : `Hola Chef Franko, me interesa la cena romántica para dos por US$${ROMANTIC_DINNER_PRICE_USD} por pareja. ¿Tienen disponibilidad?`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getSteakWhatsAppLink(lang: string) {
  const message =
    lang === 'en'
      ? "Hi Chef Franko, I'm interested in the Himalayan salt block rib-eye. Which cuts (Choice, Black Angus or Wagyu) are available for my date?"
      : 'Hola Chef Franko, me interesa el rib-eye en piedra de sal del Himalaya. ¿Qué cortes (Choice, Black Angus o Wagyu) tienen disponibles para mi fecha?';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const STEAK_CUTS = ['Choice', 'Black Angus', 'Wagyu'];

export const MenuPage: React.FC = () => {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState(getInitialCuisine);
  const [tier, setTier] = useState<'all' | TierId>(getInitialTier);

  useEffect(() => {
    if (window.location.hash === '#romantic-dinner') {
      document.getElementById('romantic-dinner')?.scrollIntoView();
    }
  }, []);

  const normalizedQuery = query.trim().toLocaleLowerCase('es-MX');
  const filteredMenus = menus.filter((menu) => {
    const matchesSearch =
      !normalizedQuery ||
      `${menu.title} ${menu.titleEn} ${menu.description} ${menu.descriptionEn} ${menu.cuisineLabels.join(' ')}`
        .toLocaleLowerCase('es-MX')
        .includes(normalizedQuery);
    const matchesCuisine = cuisine === 'all' || menu.cuisines.includes(cuisine);
    const matchesTier = tier === 'all' || menu.tier === tier;
    return matchesSearch && matchesCuisine && matchesTier;
  });

  const resetFilters = () => {
    setQuery('');
    setCuisine('all');
    setTier('all');
  };

  return (
    <section className="min-h-[70vh] bg-[#0b2a2b] px-4 py-16 text-[#eef3f1] sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <h1 className="font-serif text-4xl font-light text-white sm:text-6xl">
            {isEn ? 'Private menus' : 'Menús privados'}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#c9d8d5] sm:text-lg">
            {isEn
              ? 'Twelve menus in three tiers, plus a romantic dinner for two. Service for groups of 2 to 20 guests.'
              : 'Doce menús en tres niveles, más una cena romántica para dos. Servicio para grupos de 2 a 20 personas.'}
          </p>
          <p className="mt-3 text-sm text-[#a9bfbc]">
            {isEn
              ? `Prices are per person in USD, with approximate MXN below. US$${MINIMUM_PER_SERVICE_USD} minimum per service; exempt for Romantic Dinner for Two.`
              : `Precios por persona en USD, con el equivalente aproximado en MXN debajo. Mínimo por servicio: US$${MINIMUM_PER_SERVICE_USD}; no aplica a la Cena Romántica para Dos.`}
          </p>
          <p className="mt-1 text-xs text-[#8fa8a5]">≈ MXN ${formatMXN(MINIMUM_PER_SERVICE_USD * FX_MXN_PER_USD)}</p>
        </header>

        <div className="mt-10 grid gap-4 rounded-2xl border border-[#1d4e50] bg-[#0f3537] p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="menu-search" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5]">
              {isEn ? 'Search' : 'Buscar / Search'}
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8fa8a5]" />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={isEn ? 'Menu, ingredient or cuisine' : 'Menú, ingrediente o cocina'}
                className="min-h-11 w-full rounded-lg border border-[#2b6163] bg-[#0b2a2b] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[#8fa8a5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="menu-cuisine" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5]">
              {isEn ? 'Cuisine' : 'Tipo de cocina / Cuisine'}
            </label>
            <select
              id="menu-cuisine"
              value={cuisine}
              onChange={(event) => setCuisine(event.target.value)}
              className="min-h-11 w-full rounded-lg border border-[#2b6163] bg-[#0b2a2b] px-3 py-2.5 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
            >
              <option value="all">{isEn ? 'All cuisines' : 'Todas las cocinas / All cuisines'}</option>
              {cuisineOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="menu-tier" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5]">
              {isEn ? 'Tier' : 'Nivel / Tier'}
            </label>
            <select
              id="menu-tier"
              value={tier}
              onChange={(event) => setTier(event.target.value as 'all' | TierId)}
              className="min-h-11 w-full rounded-lg border border-[#2b6163] bg-[#0b2a2b] px-3 py-2.5 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
            >
              <option value="all">{isEn ? 'All tiers' : 'Todos los niveles / All tiers'}</option>
              {TIER_ORDER.map((tierId) => (
                <option key={tierId} value={tierId}>
                  {TIERS[tierId].name}
                </option>
              ))}
            </select>
          </div>

          <p className="self-end pb-3 text-sm text-[#c9d8d5]" role="status" aria-live="polite" aria-atomic="true">
            {isEn ? (
              <>Showing <span className="font-bold text-[#ebd6ac]">{filteredMenus.length}</span> of {menus.length} menus</>
            ) : (
              <>Mostrando <span className="font-bold text-[#ebd6ac]">{filteredMenus.length}</span> de {menus.length} menús</>
            )}
          </p>
        </div>

        {filteredMenus.length > 0 ? (
          TIER_ORDER.map((tierId) => {
            const tierMenus = filteredMenus.filter((menu) => menu.tier === tierId);
            if (tierMenus.length === 0) return null;
            return (
              <section key={tierId} className="mt-12">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#1d4e50] pb-4">
                  <h2 className="font-serif text-3xl text-white">{TIERS[tierId].name}</h2>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#c9d8d5]">
                  {isEn ? TIERS[tierId].blurbEn : TIERS[tierId].blurb}
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {tierMenus.map((menu, index) => (
                    <article key={menu.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#1d4e50] bg-[#0f3537]">
                      {menu.image && (
                        <div className="relative h-52 overflow-hidden bg-[#0f3537]">
                          <img
                            src={menu.image}
                            srcSet={menu.imageSrcSet}
                            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 400px"
                            alt={isEn ? menu.imageAltEn ?? menu.descriptionEn : menu.imageAlt ?? menu.description}
                            width={800}
                            height={600}
                            loading={index === 0 ? 'eager' : 'lazy'}
                            fetchPriority={index === 0 ? 'high' : undefined}
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-5">
                        <div className="mb-3 flex flex-wrap gap-2">
                          <span className="rounded-full border border-[#e2c48f]/30 bg-[#e2c48f]/10 px-2.5 py-1 text-xs text-[#e2c987]">
                            {TIERS[menu.tier].name}
                          </span>
                          {menu.cuisineLabels.map((label) => (
                            <span key={label} className="rounded-full border border-[#e2c48f]/30 bg-[#e2c48f]/10 px-2.5 py-1 text-xs text-[#e2c987]">
                              {isEn ? cuisineLabelsEn[label] ?? label : label}
                            </span>
                          ))}
                        </div>
                        <h3 className="font-serif text-2xl text-white">{isEn ? menu.titleEn : menu.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-[#c9d8d5]">
                          {isEn ? menu.descriptionEn : menu.description}
                        </p>
                        <p className="mt-4 flex items-center gap-2 text-sm text-[#c9d8d5]">
                          <Users aria-hidden="true" className="h-4 w-4 shrink-0 text-[#ebd6ac]" />
                          {isEn ? 'For 2 to 20 guests' : 'De 2 a 20 personas'}
                        </p>
                        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#1d4e50] pt-4">
                          <p>
                            <span className="font-semibold text-white">
                              {isEn ? 'From' : 'Desde'} US${TIER_PRICES_USD[menu.tier]} / {isEn ? 'person' : 'persona'}
                            </span>
                            <span className="mt-1 block text-xs text-[#a9bfbc]">
                              ≈ MXN ${formatMXN(TIER_PRICES_USD[menu.tier] * FX_MXN_PER_USD)} / {isEn ? 'person' : 'persona'}
                            </span>
                          </p>
                          <a
                            href={getWhatsAppLink(menu, lang)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e2c48f] px-4 py-2.5 text-sm font-bold text-[#11100e] transition-colors hover:bg-[#ebd6ac] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            {isEn ? 'Enquire' : 'Consultar'}
                            <MessageCircle aria-hidden="true" className="h-4 w-4" />
                            <span className="sr-only">{isEn ? `on WhatsApp about ${menu.titleEn}` : `por WhatsApp sobre ${menu.title}`}</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#2b6163] px-6 py-14 text-center">
            <p className="text-[#c9d8d5]">{isEn ? 'No menus match those filters.' : 'No se encontraron menús con esos filtros.'}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 min-h-11 rounded-lg px-4 py-2 text-sm font-semibold text-[#e2c987] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
            >
              {isEn ? 'Reset filters' : 'Restablecer filtros'}
            </button>
          </div>
        )}

        <section id="romantic-dinner" className="mt-14 grid overflow-hidden rounded-2xl border border-[#e2c48f]/40 bg-[#0f3537] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <img
            src="/assets/cena-romantica-villa-500ae517.webp"
            srcSet="/assets/cena-romantica-villa-mobile-c7e5e2f8.webp 480w, /assets/cena-romantica-villa-500ae517.webp 840w"
            sizes="(max-width: 768px) 92vw, 45vw"
            alt={isEn ? 'Table for two by the sea with roses, candles and a plated first course by Chef Franko' : 'Mesa para dos frente al mar con rosas, velas y un primer tiempo del Chef Franko'}
            width={840}
            height={829}
            loading="lazy"
            decoding="async"
            className="h-64 w-full object-cover md:h-full"
          />
          <div className="p-6 sm:p-8">
          <h2 className="font-serif text-3xl text-white">{isEn ? ROMANTIC_DINNER.title : ROMANTIC_DINNER.titleEs}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#c9d8d5]">
            {isEn ? ROMANTIC_DINNER.descriptionEn : ROMANTIC_DINNER.description}
          </p>
          <p className="mt-4 text-sm text-[#c9d8d5]">
            <span className="font-semibold text-white">
              {isEn ? `US$${ROMANTIC_DINNER_PRICE_USD} per couple` : `US$${ROMANTIC_DINNER_PRICE_USD} por pareja`}
            </span>
            <span className="mt-1 block text-xs text-[#a9bfbc]">
              ≈ MXN ${formatMXN(ROMANTIC_DINNER_PRICE_USD * FX_MXN_PER_USD)} {isEn ? 'per couple' : 'por pareja'}
            </span>
          </p>
          <a
            href={getRomanticWhatsAppLink(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e2c48f] px-4 py-2.5 text-sm font-bold text-[#11100e] transition-colors hover:bg-[#ebd6ac] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {isEn ? 'Enquire' : 'Consultar'}
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">{isEn ? 'on WhatsApp about the Romantic Dinner for Two' : 'por WhatsApp sobre la cena romántica para dos'}</span>
          </a>
          </div>
        </section>

        <section id="salt-block-steak" className="mt-8 grid overflow-hidden rounded-2xl border border-[#e2c48f]/40 bg-[#0f3537] md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="order-2 p-6 sm:p-8 md:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2c48f]">
              {isEn ? 'Signature upgrade' : 'Mejora de autor'}
            </p>
            <h2 className="mt-2 font-serif text-3xl text-white">
              {isEn ? 'Himalayan Salt Block Rib-Eye' : 'Rib-Eye en Piedra de Sal del Himalaya'}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#c9d8d5]">
              {isEn
                ? 'Bone-in rib-eye with roasted marrow and chimichurri, carved to order and finished on a hot Himalayan salt block. Available as the main course of any menu.'
                : 'Rib-eye con hueso, tuétano rostizado y chimichurri, cortado al momento y terminado sobre piedra de sal del Himalaya caliente. Disponible como plato fuerte de cualquier menú.'}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={isEn ? 'Available cuts' : 'Cortes disponibles'}>
              {STEAK_CUTS.map(cut => (
                <li key={cut} className="rounded-full border border-[#e2c48f]/50 px-3 py-1 text-xs font-semibold text-[#ebd6ac]">
                  {cut}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[#c9d8d5]">
              <span className="font-semibold text-white">
                {isEn ? 'Priced by weight and grade of the cut' : 'Precio según peso y grado del corte'}
              </span>
              <span className="mt-1 block text-xs text-[#a9bfbc]">
                {isEn ? 'Subject to availability · quoted with your proposal' : 'Sujeto a disponibilidad · se cotiza con tu propuesta'}
              </span>
            </p>
            <a
              href={getSteakWhatsAppLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e2c48f] px-4 py-2.5 text-sm font-bold text-[#11100e] transition-colors hover:bg-[#ebd6ac] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isEn ? 'Enquire' : 'Consultar'}
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">{isEn ? 'on WhatsApp about the salt block rib-eye' : 'por WhatsApp sobre el rib-eye en piedra de sal'}</span>
            </a>
          </div>
          <div className="relative order-1 h-64 md:order-2 md:h-auto">
            <img
              src="/assets/tomahawk-villa-poster-b3c90279.webp"
              alt={isEn ? 'Sliced bone-in rib-eye with roasted bone marrow and green chimichurri on a wooden board' : 'Rib-eye con hueso rebanado, con tuétano rostizado y chimichurri verde sobre una tabla de madera'}
              width={540}
              height={728}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
            />
          </div>
        </section>
      </div>
    </section>
  );
};
