import React, { useState } from 'react';
import { MessageCircle, Search, Users } from 'lucide-react';
import { CHEF_WHATSAPP_NUMBER } from '../lib/leadFallback';

type Menu = {
  id: string;
  title: string;
  titleEn: string;
  price: number;
  cuisines: string[];
  cuisineLabels: string[];
  image: string;
  imageSrcSet?: string;
  imagePosition?: string;
  imageAlt: string;
};

const menus: Menu[] = [
  {
    id: 'molcajetes-mariscos',
    title: 'Molcajetes de mariscos',
    titleEn: 'Seafood Molcajetes',
    price: 1000,
    cuisines: ['chefs-special', 'local', 'seafood'],
    cuisineLabels: ['Especial del Chef', 'Local'],
    image: '/assets/img_0849.webp',
    imageSrcSet: '/assets/img_0849-mobile.webp 480w, /assets/img_0849.webp 683w',
    imagePosition: 'center',
    imageAlt: 'Camarón del Pacífico emplatado por el Chef Franko Salgado',
  },
  {
    id: 'menu-temporada',
    title: 'Menu de temporada',
    titleEn: 'Seasonal Menu',
    price: 970,
    cuisines: ['mediterranean', 'local', 'seafood'],
    cuisineLabels: ['Mediterránea', 'Local', 'Mariscos'],
    image: '/assets/banquete_gala_frente_al_mar-desktop.webp',
    imageSrcSet: '/assets/banquete_gala_frente_al_mar-mobile.webp 480w, /assets/banquete_gala_frente_al_mar-desktop.webp 840w',
    imagePosition: 'center 55%',
    imageAlt: 'Plato de temporada con flores comestibles y salsas del Chef Franko',
  },
  {
    id: 'vegano-gourmet',
    title: 'Vegano gourmet',
    titleEn: 'Gourmet Vegan',
    price: 1000,
    cuisines: ['chefs-special'],
    cuisineLabels: ['Especial del Chef'],
    image: '/assets/IMG_1767.webp',
    imageSrcSet: '/assets/IMG_1767-mobile.webp 480w, /assets/IMG_1767.webp 683w',
    imagePosition: 'center',
    imageAlt: 'Plato de vegetales de temporada con espuma, de alta cocina',
  },
  {
    id: 'birthday-chef',
    title: 'Birthday chef experience',
    titleEn: 'Birthday Chef Experience',
    price: 970,
    cuisines: ['italian', 'chefs-special', 'mediterranean'],
    cuisineLabels: ['Italiana', 'Especial del Chef', 'Mediterránea'],
    image: '/assets/dessert_chocolate_cone-desktop.webp',
    imageSrcSet: '/assets/dessert_chocolate_cone-mobile.webp 480w, /assets/dessert_chocolate_cone-desktop.webp 840w',
    imagePosition: 'center',
    imageAlt: 'Postre de autor con cono de chocolate para celebración',
  },
  {
    id: 'menu-adelaida',
    title: 'El menu de adelaida',
    titleEn: "Adelaide's Menu",
    price: 999,
    cuisines: ['chefs-special', 'local', 'fusion'],
    cuisineLabels: ['Especial del Chef', 'Local', 'Fusión'],
    image: '/assets/belli_pure_cebolla_tatemada-desktop.webp',
    imageSrcSet: '/assets/belli_pure_cebolla_tatemada-mobile.webp 480w, /assets/belli_pure_cebolla_tatemada-desktop.webp 840w',
    imagePosition: 'center 60%',
    imageAlt: 'Plato de autor con puré de cebolla tatemada y zanahoria glaseada',
  },
  {
    id: 'chef-casual',
    title: 'Especial del chef – casual',
    titleEn: "Chef's Special – Casual",
    price: 970,
    cuisines: ['chefs-special', 'mediterranean'],
    cuisineLabels: ['Especial del Chef', 'Mediterránea'],
    image: '/assets/IMG_1937.webp',
    imageSrcSet: '/assets/IMG_1937-mobile.webp 480w, /assets/IMG_1937.webp 683w',
    imagePosition: 'center',
    imageAlt: 'Pescado con costra de calabacita y vegetales de temporada',
  },
  {
    id: 'signature-tasting',
    title: 'Signature tasting menu',
    titleEn: 'Signature Tasting Menu',
    price: 1000,
    cuisines: ['french', 'chefs-special', 'seafood'],
    cuisineLabels: ['Francesa', 'Especial del Chef', 'Mariscos'],
    image: '/assets/IMG_1389.webp',
    imageSrcSet: '/assets/IMG_1389-mobile.webp 480w, /assets/IMG_1389.webp 683w',
    imagePosition: 'center',
    imageAlt: 'Tiempo de menú degustación con roulade y vegetales glaseados',
  },
  {
    id: 'mar-y-mar',
    title: 'Mar y mar exclusivo',
    titleEn: 'Exclusive Sea & Sea',
    price: 1200,
    cuisines: ['seafood'],
    cuisineLabels: ['Mariscos/Pescados'],
    image: '/assets/IMG_1823.webp',
    imageSrcSet: '/assets/IMG_1823-mobile.webp 480w, /assets/IMG_1823.webp 1215w',
    imagePosition: 'center',
    imageAlt: 'Servicio de un tiempo emplatado durante una cena privada',
  },
  {
    id: 'menu-fusion',
    title: 'Menu fusion, exclusivo',
    titleEn: 'Exclusive Fusion Menu',
    price: 1200,
    cuisines: ['fusion'],
    cuisineLabels: ['Fusión'],
    image: '/assets/paleta_de_chivo.webp',
    imageSrcSet: '/assets/paleta_de_chivo-mobile.webp 480w, /assets/paleta_de_chivo.webp 683w',
    imagePosition: 'center',
    imageAlt: 'Paleta de chivo cocinada a punto por el Chef Franko',
  },
  {
    id: 'el-patasalada',
    title: 'El patasalada',
    titleEn: 'El Patasalada',
    price: 1350,
    cuisines: ['japanese', 'seafood', 'fusion'],
    cuisineLabels: ['Japonesa', 'Mariscos', 'Fusión'],
    image: '/assets/creme_brulee_cangrejo_real-desktop.webp',
    imageSrcSet: '/assets/creme_brulee_cangrejo_real-mobile.webp 480w, /assets/creme_brulee_cangrejo_real-desktop.webp 800w',
    imagePosition: 'center 80%',
    imageAlt: 'Crème brûlée de cangrejo real con hinojo y anís estrella',
  },
];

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

const priceFormatter = new Intl.NumberFormat('es-MX');
const whatsappNumber = CHEF_WHATSAPP_NUMBER;

function getWhatsAppLink(menu: Menu) {
  const message = `Hola Chef Franko, me interesa reservar el menú ${menu.title} ($${priceFormatter.format(menu.price)} MXN por persona, de 2 a 20 personas; entiendo que el mínimo por evento es de US$500). ¿Tienen disponibilidad?`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MenuPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const normalizedQuery = query.trim().toLocaleLowerCase('es-MX');
  const filteredMenus = menus.filter((menu) => {
    const matchesSearch = !normalizedQuery
      || `${menu.title} ${menu.titleEn} ${menu.cuisineLabels.join(' ')}`
        .toLocaleLowerCase('es-MX')
        .includes(normalizedQuery);
    const matchesCuisine = cuisine === 'all' || menu.cuisines.includes(cuisine);
    const matchesPrice = priceRange === 'all'
      || (priceRange === 'up-to-1000' && menu.price <= 1000)
      || (priceRange === '1001-1200' && menu.price >= 1001 && menu.price <= 1200)
      || (priceRange === 'over-1200' && menu.price > 1200);
    return matchesSearch && matchesCuisine && matchesPrice;
  });

  const resetFilters = () => {
    setQuery('');
    setCuisine('all');
    setPriceRange('all');
  };

  return (
    <section className="min-h-[70vh] bg-[#0b2a2b] px-4 py-16 text-[#eef3f1] sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <h1 className="font-serif text-4xl font-light text-white sm:text-6xl">Menús privados</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#c9d8d5] sm:text-lg">
            Diez propuestas para compartir en casa, en tu villa o durante una celebración.
            Servicio para grupos de 2 a 20 personas.
          </p>
          <p className="mt-3 text-sm text-[#a9bfbc]">Precios por persona en pesos mexicanos (MXN).</p>
          <p className="mt-2 text-sm font-semibold text-[#ebd6ac]">
            Mínimo por evento: US$500 (ingredientes, servicio en tu villa y limpieza incluidos).
          </p>
        </header>

        <div className="mt-10 grid gap-4 rounded-2xl border border-[#1d4e50] bg-[#0f3537] p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="menu-search" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5]">
              Buscar / Search
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8fa8a5]" />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Menú, ingrediente o cocina"
                className="min-h-11 w-full rounded-lg border border-[#2b6163] bg-[#0b2a2b] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-[#8fa8a5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="menu-cuisine" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5]">
              Tipo de cocina / Cuisine
            </label>
            <select
              id="menu-cuisine"
              value={cuisine}
              onChange={(event) => setCuisine(event.target.value)}
              className="min-h-11 w-full rounded-lg border border-[#2b6163] bg-[#0b2a2b] px-3 py-2.5 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
            >
              <option value="all">Todas las cocinas / All cuisines</option>
              {cuisineOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="menu-price" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#c9d8d5]">
              Rango de precio / Price range
            </label>
            <select
              id="menu-price"
              value={priceRange}
              onChange={(event) => setPriceRange(event.target.value)}
              className="min-h-11 w-full rounded-lg border border-[#2b6163] bg-[#0b2a2b] px-3 py-2.5 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
            >
              <option value="all">Todos los precios / All prices</option>
              <option value="up-to-1000">Hasta $1,000 MXN / pers.</option>
              <option value="1001-1200">$1,001 a $1,200 MXN / pers.</option>
              <option value="over-1200">Más de $1,200 MXN / pers.</option>
            </select>
          </div>

          <p className="self-end pb-3 text-sm text-[#c9d8d5]" role="status" aria-live="polite" aria-atomic="true">
            Mostrando <span className="font-bold text-[#ebd6ac]">{filteredMenus.length}</span> de {menus.length} menús
          </p>
        </div>

        {filteredMenus.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMenus.map((menu, index) => (
              <article key={menu.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#1d4e50] bg-[#0f3537]">
                <div className="relative h-52 overflow-hidden bg-[#0f3537]">
                  <img
                    src={menu.image}
                    srcSet={menu.imageSrcSet}
                    style={{ objectPosition: menu.imagePosition }}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                    alt={menu.imageAlt}
                    width={800}
                    height={600}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {menu.cuisineLabels.map((label) => (
                      <span key={label} className="rounded-full border border-[#e2c48f]/30 bg-[#e2c48f]/10 px-2.5 py-1 text-xs text-[#e2c987]">
                        {label}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-serif text-2xl text-white">{menu.title}</h2>
                  <p className="mt-1 text-sm italic text-[#a9bfbc]">{menu.titleEn}</p>
                  <p className="mt-4 flex items-center gap-2 text-sm text-[#c9d8d5]">
                    <Users aria-hidden="true" className="h-4 w-4 shrink-0 text-[#ebd6ac]" />
                    De 2 a 20 personas
                  </p>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#1d4e50] pt-4">
                    <p>
                      <span className="block text-xs text-[#a9bfbc]">Desde</span>
                      <span className="font-semibold text-white">${priceFormatter.format(menu.price)} MXN</span>
                      <span className="ml-1 text-xs text-[#a9bfbc]">/ persona</span>
                    </p>
                    <a
                      href={getWhatsAppLink(menu)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e2c48f] px-4 py-2.5 text-sm font-bold text-[#11100e] transition-colors hover:bg-[#ebd6ac] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Consultar
                      <MessageCircle aria-hidden="true" className="h-4 w-4" />
                      <span className="sr-only">por WhatsApp sobre {menu.title}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[#2b6163] px-6 py-14 text-center">
            <p className="text-[#c9d8d5]">No se encontraron menús con esos filtros.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 min-h-11 rounded-lg px-4 py-2 text-sm font-semibold text-[#e2c987] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ebd6ac]"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
