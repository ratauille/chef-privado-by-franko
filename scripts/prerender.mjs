import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, dirname, resolve, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import Beasties from 'beasties';

const root = resolve(import.meta.dirname, '..');
const distDir = join(root, 'dist');
const serverDir = join(root, 'node_modules', `.chef4you-prerender-${process.pid}`);
const routes = {
  '/': {
    title: 'Private Chef Puerto Vallarta & Punta Mita | Chef Franko Salgado',
    description:
      'Luxury private chef experiences, personalized tasting menus and villa dining in Puerto Vallarta, Punta Mita and Riviera Nayarit. Book Chef Franko.',
  },
  '/private-chef-punta-mita': {
    title: 'Private Chef in Punta Mita | Chef Franko Salgado',
    description:
      'Private chef in Punta Mita for villa dinners, intimate celebrations and bespoke tasting menus with fresh Pacific seafood, table service and full kitchen cleanup.',
  },
  '/private-chef-nuevo-nayarit': {
    title: 'Private Chef in Nuevo Nayarit | Chef Franko Salgado',
    description:
      'Private chef in Nuevo Nayarit for family meals, group gatherings and vacation dinners at your residence, including ingredient sourcing, table service and cleanup.',
  },
  '/private-chef-puerto-vallarta': {
    title: 'Private Chef in Puerto Vallarta | Chef Franko Salgado',
    description:
      'Private chef in Puerto Vallarta for villa dinners, romantic evenings and celebrations for 2 to 20 guests, with personalized tasting menus, fresh Pacific seafood and full table service.',
  },
  '/private-villa-dinner': {
    title: 'Private Villa Dinner in Puerto Vallarta & Riviera Nayarit',
    description:
      'Plan a villa dinner with Chef Franko in Puerto Vallarta, Punta Mita or Nuevo Nayarit. Explore plated tasting menus and family-style dining.',
  },
  '/romantic-dinner-puerto-vallarta': {
    title: 'Romantic Private Dinner in Puerto Vallarta',
    description:
      'Celebrate an anniversary or special evening with a chef-prepared dinner for two at your Puerto Vallarta villa or condo.',
  },
  '/christmas-new-year-private-chef-puerto-vallarta': {
    title: 'Christmas & New Year’s Eve Private Chef in Puerto Vallarta | Chef Franko Salgado',
    description:
      'Christmas Eve or New Year’s Eve dinner cooked and served in your villa in Puerto Vallarta, Punta Mita and Riviera Nayarit. Menus from US$95 per person. Limited dates.',
  },
  '/cooking-classes-puerto-vallarta': {
    title: 'Private Cooking Classes in Puerto Vallarta',
    description:
      'Plan a private Mexican cooking class with Chef Franko. Cook together and sit down to share the dishes you prepare.',
  },
  '/menu': {
    title: 'Private Chef Menus & Prices | Chef Franko Salgado',
    description:
      'Twelve private chef menus from US$95 per person, Romantic Dinner for Two at US$320 and a salt block rib-eye. US$500 minimum per service.',
  },
  '/galeria': {
    title: 'Private Chef Gallery | Chef Franko Salgado',
    description:
      'Explore signature dishes, culinary technique and private villa dining captured by Chef Franko Salgado.',
  },
  '/experiencias': {
    title: 'Private Chef Experiences | Chef Franko Salgado',
    description:
      'Discover bespoke villa dinners, tasting menus, celebrations and chef-led experiences in Puerto Vallarta and Punta Mita.',
  },
  '/chef-franko': {
    title: 'Chef Franko Salgado | Private Chef',
    description:
      'Meet Chef Franko Salgado and discover refined private dining shaped around your guests, setting and celebration.',
  },
  '/concierge': {
    title: 'Concierge & Villa Partner Program | Chef Franko Salgado',
    description:
      'Recommend Chef Franko Salgado to your villa guests in Punta Mita, Puerto Vallarta and Nuevo Nayarit. Private dining from US$500 per event and a 10% partner commission.',
  },
  '/privacy': {
    title: 'Aviso de Privacidad | Chef Franko Salgado',
    description:
      'Aviso de privacidad y tratamiento de datos personales de Chef Franko Salgado en Puerto Vallarta y Riviera Nayarit. Información sobre derechos ARCO y canales de atención.',
  },
  '/reservar': {
    title: 'Reserve a Private Chef Experience | Chef Franko Salgado',
    description:
      'Request a tailored private chef proposal for your date, guest count and villa location in Riviera Nayarit.',
  },
  '/es': {
    title: 'Chef privado en Puerto Vallarta y Punta Mita | Chef Franko Salgado',
    description:
      'Cenas privadas, menús degustación y servicio de chef en villas de Puerto Vallarta, Punta Mita y Nuevo Nayarit. Solicita una propuesta personalizada.',
    lang: 'es',
  },
  '/es/chef-privado-punta-mita': {
    title: 'Chef privado en Punta Mita | Cenas en villa con Chef Franko Salgado',
    description:
      'Planea una cena privada en tu villa de Punta Mita con Chef Franko. Menús personalizados y coordinación del servicio según tu grupo y residencia.',
    lang: 'es',
  },
  '/es/chef-privado-nuevo-nayarit': {
    title: 'Chef privado en Nuevo Nayarit y Nuevo Vallarta | Chef Franko Salgado',
    description:
      'Cenas con chef privado para villas, departamentos y estancias familiares en Nuevo Nayarit o Nuevo Vallarta. Consulta menús y disponibilidad con Chef Franko.',
    lang: 'es',
  },
  '/es/chef-privado-puerto-vallarta': {
    title: 'Chef privado en Puerto Vallarta | Chef Franko Salgado',
    description:
      'Cenas privadas en villa, veladas románticas y celebraciones en Puerto Vallarta con Chef Franko. Menús personalizados, mariscos frescos del Pacífico y servicio completo en tu residencia.',
    lang: 'es',
  },
  '/es/cena-privada-en-villa': {
    title: 'Cena privada en villa en Puerto Vallarta y Riviera Nayarit',
    description:
      'Planea una cena en villa con Chef Franko en Puerto Vallarta, Punta Mita o Nuevo Nayarit. Explora menús degustación y servicio al centro.',
    lang: 'es',
  },
  '/es/cena-romantica-puerto-vallarta': {
    title: 'Cena romántica privada en Puerto Vallarta',
    description:
      'Celebra un aniversario o una noche especial con una cena para dos preparada por Chef Franko en tu villa o departamento en Puerto Vallarta.',
    lang: 'es',
  },
  '/es/chef-privado-navidad-ano-nuevo-puerto-vallarta': {
    title: 'Chef privado para Navidad y Año Nuevo en Puerto Vallarta | Chef Franko Salgado',
    description:
      'Cena de Nochebuena o Año Nuevo preparada y servida en tu villa en Puerto Vallarta, Punta Mita y Riviera Nayarit. Menús desde US$95 por persona. Fechas limitadas.',
    lang: 'es',
  },
  '/es/clases-de-cocina-puerto-vallarta': {
    title: 'Clases privadas de cocina en Puerto Vallarta',
    description:
      'Planea una clase privada de cocina mexicana con Chef Franko. Cocinen juntos y siéntense a compartir los platillos que preparen.',
    lang: 'es',
  },
  '/es/menu': {
    title: 'Menús de chef privado | Chef Franko Salgado',
    description:
      'Doce menús de chef privado desde US$95 por persona, cena romántica para dos por US$320 y rib-eye en piedra de sal. Mínimo de US$500 por servicio.',
    lang: 'es',
  },
  '/es/galeria': {
    title: 'Galería gastronómica | Chef Franko Salgado',
    description:
      'Explora platillos, técnica culinaria y experiencias de cenas privadas del Chef Franko Salgado en Puerto Vallarta y Riviera Nayarit.',
    lang: 'es',
  },
  '/es/experiencias': {
    title: 'Experiencias de chef privado en Puerto Vallarta | Chef Franko Salgado',
    description:
      'Descubre cenas en villa, menús degustación y celebraciones con Chef Franko en Puerto Vallarta, Punta Mita y Nuevo Nayarit.',
    lang: 'es',
  },
  '/es/chef-franko': {
    title: 'Chef Franko Salgado | Chef privado en Puerto Vallarta',
    description:
      'Conoce al Chef Franko Salgado y su propuesta de cocina personalizada, ingredientes de temporada y hospitalidad en Puerto Vallarta y Riviera Nayarit.',
    lang: 'es',
  },
  '/es/concierge': {
    title: 'Programa para concierges y villas | Chef Franko Salgado',
    description:
      'Recomienda al Chef Franko Salgado a los huéspedes de tus villas en Punta Mita, Puerto Vallarta y Nuevo Nayarit. Cenas privadas desde US$500 por evento y 10% de comisión.',
    lang: 'es',
  },
  '/es/privacy': {
    title: 'Aviso de Privacidad | Chef Franko Salgado',
    description:
      'Información sobre datos personales, canales de contacto y solicitudes de privacidad de Chef Franko Salgado. Aviso en revisión legal.',
    lang: 'es',
  },
  '/es/reservar': {
    title: 'Reserva un chef privado en Puerto Vallarta | Chef Franko Salgado',
    description:
      'Comparte fecha, número de invitados, ubicación y preferencias para solicitar una propuesta de chef privado en Puerto Vallarta, Punta Mita o Nuevo Nayarit.',
    lang: 'es',
  },
  '/admin': {
    title: 'Administración | Chef Franko Salgado',
    description:
      'Panel administrativo de Chef Franko Salgado.',
    noIndex: true,
  },
};

function replaceMeta(html, route, meta) {
  const canonical = `https://chef4youbyfranko.com${route === '/' ? '/' : `${route}/`}`;
  // EN <-> ES parallel routes (for hreflang). /admin has no parallel and is noindex.
  const alternates = {
    '/': '/es',
    '/private-chef-punta-mita': '/es/chef-privado-punta-mita',
    '/private-chef-nuevo-nayarit': '/es/chef-privado-nuevo-nayarit',
    '/private-chef-puerto-vallarta': '/es/chef-privado-puerto-vallarta',
    '/private-villa-dinner': '/es/cena-privada-en-villa',
    '/romantic-dinner-puerto-vallarta': '/es/cena-romantica-puerto-vallarta',
    '/cooking-classes-puerto-vallarta': '/es/clases-de-cocina-puerto-vallarta',
    '/christmas-new-year-private-chef-puerto-vallarta': '/es/chef-privado-navidad-ano-nuevo-puerto-vallarta',
    '/menu': '/es/menu',
    '/galeria': '/es/galeria',
    '/experiencias': '/es/experiencias',
    '/chef-franko': '/es/chef-franko',
    '/privacy': '/es/privacy',
    '/reservar': '/es/reservar',
    '/concierge': '/es/concierge',
  };
  const alternateOf = Object.fromEntries(
    Object.entries(alternates).flatMap(([en, es]) => [[en, es], [es, en]]),
  );
  const hreflangLinks = (() => {
    if (route === '/admin') return '';
    const other = alternateOf[route];
    if (!other) return '';
    const enRoute = route.startsWith('/es') ? other : route;
    const esRoute = route.startsWith('/es') ? route : other;
    const enUrl = `https://chef4youbyfranko.com${enRoute === '/' ? '/' : `${enRoute}/`}`;
    const esUrl = `https://chef4youbyfranko.com${esRoute}/`;
    return (
      `<link rel="alternate" hreflang="en" href="${enUrl}" />` +
      `<link rel="alternate" hreflang="es" href="${esUrl}" />` +
      `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`
    );
  })();
  const replacements = [
    [/<title>[^<]*<\/title>/i, `<title>${meta.title.replaceAll('&', '&amp;')}</title>`],
    [/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${meta.description}" />`],
    [/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${canonical}" />${hreflangLinks}`],
    [/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${meta.title.replaceAll('&', '&amp;')}" />`],
    [/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${meta.description}" />`],
    [/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonical}" />`],
  ];

  if (route === '/es' || route.startsWith('/es/')) {
    replacements.push([/<html\s+lang="[^"]*"/i, '<html lang="es-MX"']);
  }

  if (meta.noIndex) {
    replacements.push([
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />',
    ]);
  }

  if (meta.lang) {
    replacements.push([
      /<html\s+lang="[^"]*"/i,
      `<html lang="${meta.lang}"`,
    ]);
  }

  return replacements.reduce((result, [pattern, value]) => result.replace(pattern, value), html);
}

async function main() {
  await rm(serverDir, { recursive: true, force: true });
  await build({
    root,
    configFile: false,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': join(root, 'src'),
      },
    },
    build: {
      ssr: join(root, 'src/entry-server.tsx'),
      outDir: serverDir,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  });

  const serverModule = await import(pathToFileURL(join(serverDir, 'entry-server.js')).href);
  const template = await readFile(join(distDir, 'index.html'), 'utf8');
  // Inline the CSS each page needs to paint above the fold; the full stylesheet
  // then loads without blocking rendering.
  const beasties = new Beasties({
    path: distDir,
    publicPath: '/',
    preload: 'media',
    pruneSource: false,
    reduceInlineStyles: false,
    logLevel: 'warn',
  });

  for (const [route, meta] of Object.entries(routes)) {
    const rendered = await serverModule.render(route);
    const page = replaceMeta(template.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`), route, meta);
    // React 18 streaming can emit a stray NUL byte when a multi-byte character
    // lands on its 2 KB chunk boundary; the character itself stays intact.
    const nulCount = (page.match(/\u0000/g) || []).length;
    if (nulCount) console.warn(`[prerender] removed ${nulCount} stray NUL byte(s) in ${route}`);
    const document = await beasties.process(page.replace(/\u0000/g, ''));
    const outputPath = route === '/' ? join(distDir, 'index.html') : join(distDir, route.slice(1), 'index.html');
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, document, 'utf8');
    console.log(`Prerendered ${route} -> ${relative(root, outputPath)}`);
  }

  await rm(serverDir, { recursive: true, force: true });
}

main().catch(error => {
  console.error('[prerender] failed:', error);
  process.exitCode = 1;
});
