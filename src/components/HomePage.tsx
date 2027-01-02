import React from 'react';
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../lib/i18n';
import { ShaderBackground } from './ShaderBackground';
import '../styles/home.css';

const WhatsAppIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const copy = {
  en: {
    skip: 'Skip to main content',
    tagline: 'Private Chef',
    h1Eyebrow: 'Private Chef in Punta Mita & Puerto Vallarta',
    h1Before: 'The Pacific, your villa',
    h1Line2: 'and a',
    h1Accent: 'signature table.',
    lead: 'Chef Franko Salgado and his brigade cook and serve in your residence in Punta Mita, Puerto Vallarta or Nuevo Nayarit.',
    cta: 'Request a private dinner',
    ctaShort: 'Book',
    badgeLabel: 'Private experiences',
    badgeSub: 'per event, 2 to 20 guests · dinner for two US$320',
    badgeFoot: 'Menu, market shopping, service and cleanup included.',
    introEyebrow: 'The experience',
    introTitle: 'Holidays are remembered',
    introAccent: 'at the table.',
    introP1: 'An evening at your villa with a menu designed only for your guests: Pacific seafood, fine-dining technique and service you feel without noticing.',
    introP2: 'You choose the date and the occasion. We take care of everything else.',
    videoCaption: 'Bone-in rib-eye with roasted marrow and chimichurri, carved to order',
    videoAlt: 'Sliced bone-in rib-eye with roasted bone marrow and green chimichurri on a wooden board',
    exp: [
      { tag: '01 · Signature dinner', title: 'Private Mexican Tasting Dinner', desc: 'Five courses of contemporary Mexican cuisine, plated and served course by course.', go: 'Request this dinner' },
      { tag: '02 · From the Pacific', title: 'Pacific Seafood Tasting', desc: 'The catch of the day from Banderas Bay, turned into a tasting menu.', go: 'Request this dinner' },
      { tag: '03 · Mornings by the sea', title: 'Villa Brunch by Franko', desc: 'A signature brunch served on your terrace, unhurried.', go: 'Request this brunch' },
    ],
    incEyebrow: 'What is included',
    holidayTag: 'Season 2026',
    holidayText: 'Christmas Eve & New Year’s Eve in your villa · Limited dates',
    holidayCta: 'See holiday dinners →',
    holidayHref: '/christmas-new-year-private-chef-puerto-vallarta',
    incTitle: 'You simply arrive at the table.',
    incLead: 'From the morning market to the last glass, Chef Franko and his brigade take care of everything, so you and your guests only enjoy the evening.',
    incPrice: 'Menus from US$95 per person · US$500 minimum per event',
    incCta: 'See the menus →',
    inc: [
      ['Bespoke menu', 'Built around each guest’s tastes, allergies and diets.'],
      ['Market of the day', 'Local catch, prime cuts and regional produce.'],
      ['Plated service', 'Cooked in your villa and served course by course.'],
      ['Full cleanup', 'Your kitchen spotless at the end of the night.'],
    ],
    areasEyebrow: 'Destinations',
    areasTitle: 'We cook where you stay.',
    areasLead: 'Your villa becomes the restaurant. We bring the brigade, the market produce and the full service anywhere in Banderas Bay, from Mismaloya to Punta Mita.',
    areasCta: 'Ask about your area on WhatsApp →',
    chefEyebrow: 'The Chef',
    chefTitle: 'Fine dining with the warmth of someone welcoming you home.',
    chefP1: 'With classical training at Le Cordon Bleu and years leading luxury hospitality kitchens, Chef Franko Salgado brings fine-dining standards into private residences.',
    chefP2: 'Every event is carried out with discretion: we arrive, cook, serve and leave without you having to think about a thing.',
    chefLink: 'Meet Chef Franko',
    reviewsEyebrow: 'Guest reviews',
    reviewsTitle: 'What our guests say.',
    reviewsSummary: '5.0 · guest reviews',
    reviewsStarsLabel: '5 out of 5 stars',
    reviewsSource: 'Airbnb review',
    reviewsLink: 'See all reviews on Airbnb →',
    featuredQuote: 'We hired Chef Franko Salgado of Chef4You for a private birthday dinner at our condo in Puerto Vallarta, and he gave us the best meal of our trip. He had a last-minute scheduling issue with his sous chef and ended up cooking the entire dinner solo, including cleanup. He handled it without missing a beat. Course after course came out beautifully plated, the kind of presentation you would expect from a fine dining restaurant, not a home kitchen. We started with a bright, fresh ceviche, then tuna tataki with a beet-mango gazpacho. A shrimp taco on blue corn with fried local queso was a standout. The main course, grilled sea bass with shrimp in a rich champagne butter sauce, was cooked perfectly. He finished with a homemade tres leches birthday cake with fresh berries, made from scratch. Talented chef, beautiful food, and someone who clearly cares about the people he is cooking for. We would book him again without hesitation and recommend him to anyone looking for a private chef in Puerto Vallarta.',
    featuredMeta: 'Birthday dinner in Puerto Vallarta · December 2026',
    featuredSource: 'Direct booking',
    googleQuote: 'Chef Franko went above and beyond for my group and I while we were visiting Sayulita, Mexico for my 30th birthday this past November. His sous chef and him travelled to our Villa to set up a four course meal, with drinks, that had so much thought, expertise, and beautiful plating in every aspect of the dinner. Thank you so much Chef Franko for an amazing private dinner experience that we will not soon forget. If you are looking for a special culinary experience for your group in the Jalisco region, look no further.',
    googleOrigin: '30th birthday in Sayulita',
    googleDate: 'November 2026',
    googleSource: 'Google review',
    // Lisa (Airbnb, 31 dic 2026): "[…]" marca el corte de sus comentarios sobre las comisiones de Airbnb y la propina.
    lisaQuote: 'Franko had everything ready to go when he arrived (even though traffic caused a two hour drive to us!) and served a delicious meal to all 13 of us. He had options for allergies, the children, and also those who didn\'t like spicy food. After soup, enchiladas, beans, rice, many salsa choices and toppings, ceviche, special drinks, plus dessert, we were stuffed! Everything was beyond delicious. […] Franko is a top notch chef, courteous, and I highly recommend a meal (or two) with him!',
    lisaOrigin: 'New Year’s Eve dinner in Riviera Nayarit',
    lisaDate: 'December 2026',
    gabyQuote: 'What an experience! It was absolutely delicious. Highly recommend Jorge and team. The food was absolutely fantastic. The service was top notch. We had a full 4-course dinner with a dessert at the end celebrating a birthday and they made the whole experience unforgettable and delicious. Highly recommended.',
    gabyOrigin: 'Birthday dinner',
    gabyDate: 'December 2026',
    emiQuote: 'Franko made the trek all the way from Puerto Vallarta on Christmas Eve to make my family an incredible meal! Every course was delicious and he was a true professional. Highly recommend!',
    emiOrigin: 'Oakland, California',
    emiDate: 'December 2026',
    seanQuote: 'Franko was amazing and went above and beyond to make sure we had an excellent experience. He was also really accommodating to an allergy and worked around it seemlessly. Highly recommend!!',
    seanOrigin: 'Reno, Nevada',
    seanDate: 'December 2026',
    faqEyebrow: 'Questions',
    ctaEyebrow: 'Reservations',
    ctaTitle: 'Book the evening',
    ctaAccent: 'they will remember.',
    ctaCopy: 'Share your date, guest count and villa location. You will receive a personalized menu proposal by WhatsApp or email.',
    reservar: 'Book',
    footerNote: 'Private dining in Punta Mita & Riviera Nayarit',
    privacy: 'Privacy notice',
    alts: {
      hero: 'Chef Franko Salgado with his culinary brigade',
      exp: ['Mexican plates with braised meat, mole, pickled onion and charred corn', 'Pacific shrimp plated in citrus sauce', 'Signature dessert with chocolate cone'],
      chef: 'Chef Franko Salgado cooking',
    },
  },
  es: {
    skip: 'Saltar al contenido',
    tagline: 'Chef Privado',
    h1Eyebrow: 'Chef privado en Punta Mita y Puerto Vallarta',
    h1Before: 'El mar, tu villa',
    h1Line2: 'y una mesa',
    h1Accent: 'de autor.',
    lead: 'El Chef Franko Salgado y su brigada cocinan y sirven en tu residencia de Punta Mita, Puerto Vallarta o Nuevo Nayarit.',
    cta: 'Solicitar una cena privada',
    ctaShort: 'Reservar',
    badgeLabel: 'Experiencias privadas',
    badgeSub: 'por evento, de 2 a 20 invitados · cena para dos US$320',
    badgeFoot: 'Menú, compras, servicio y limpieza incluidos.',
    introEyebrow: 'La experiencia',
    introTitle: 'Las vacaciones se recuerdan',
    introAccent: 'en la mesa.',
    introP1: 'Una noche en tu villa con un menú pensado solo para tus invitados: producto del Pacífico, técnica de alta cocina y un servicio que se nota sin hacerse notar.',
    introP2: 'Tú eliges la fecha y la ocasión. Nosotros nos ocupamos de todo lo demás.',
    videoCaption: 'Rib-eye con hueso, tuétano rostizado y chimichurri, cortado al momento',
    videoAlt: 'Rib-eye con hueso rebanado, con tuétano rostizado y chimichurri verde sobre una tabla de madera',
    exp: [
      { tag: '01 · Cena de autor', title: 'Private Mexican Tasting Dinner', desc: 'Cinco tiempos de cocina mexicana contemporánea, emplatados y servidos tiempo por tiempo.', go: 'Solicitar esta cena' },
      { tag: '02 · Del Pacífico', title: 'Pacific Seafood Tasting', desc: 'La pesca del día de la bahía de Banderas en un menú degustación.', go: 'Solicitar esta cena' },
      { tag: '03 · Mañanas frente al mar', title: 'Villa Brunch by Franko', desc: 'Brunch de autor servido en tu terraza, sin prisas.', go: 'Solicitar este brunch' },
    ],
    incEyebrow: 'Qué incluye',
    holidayTag: 'Temporada 2026',
    holidayText: 'Nochebuena y Año Nuevo en tu villa · Fechas limitadas',
    holidayCta: 'Ver cenas de fiestas →',
    holidayHref: '/es/chef-privado-navidad-ano-nuevo-puerto-vallarta',
    incTitle: 'Tú solo llegas a la mesa.',
    incLead: 'Del mercado de la mañana a la última copa, el Chef Franko y su brigada se encargan de todo para que tú y tus invitados solo disfruten la noche.',
    incPrice: 'Menús desde US$95 por persona · mínimo US$500 por evento',
    incCta: 'Ver los menús →',
    inc: [
      ['Menú a medida', 'Según gustos, alergias y dietas de cada invitado.'],
      ['Mercado del día', 'Pesca local, cortes selectos y producto regional.'],
      ['Servicio emplatado', 'Cocina en tu villa y servicio tiempo por tiempo.'],
      ['Limpieza completa', 'Tu cocina impecable al terminar la noche.'],
    ],
    areasEyebrow: 'Destinos',
    areasTitle: 'Cocinamos donde te hospedas.',
    areasLead: 'Tu villa se convierte en el restaurante. Llevamos la brigada, el producto del mercado y el servicio completo a toda la Bahía de Banderas, de Mismaloya a Punta Mita.',
    areasCta: 'Pregunta por tu zona en WhatsApp →',
    chefEyebrow: 'El Chef',
    chefTitle: 'Alta cocina con la calidez de quien te recibe en casa.',
    chefP1: 'Con formación clásica en Le Cordon Bleu y años al frente de cocinas de hospitalidad de lujo, el Chef Franko Salgado lleva estándares de alta cocina a residencias privadas.',
    chefP2: 'Cada evento se ejecuta con discreción: llegamos, cocinamos, servimos y nos retiramos sin que tengas que pensar en nada.',
    chefLink: 'Conocer al Chef Franko',
    reviewsEyebrow: 'Reseñas',
    reviewsTitle: 'Lo que dicen nuestros invitados.',
    reviewsSummary: '5.0 · reseñas de invitados',
    reviewsStarsLabel: '5 de 5 estrellas',
    reviewsSource: 'Reseña de Airbnb · traducción de Airbnb del inglés',
    reviewsLink: 'Ver todas las reseñas en Airbnb →',
    featuredQuote: 'Contratamos al Chef Franko Salgado de Chef4You para una cena privada de cumpleaños en nuestro condominio en Puerto Vallarta, y nos dio la mejor comida de nuestro viaje. Tuvo un imprevisto de último minuto con su sous chef y terminó cocinando toda la cena solo, incluida la limpieza. Lo manejó sin perder el ritmo. Tiempo tras tiempo, los platos salieron bellamente emplatados, con la presentación que esperarías de un restaurante de alta cocina, no de una cocina de casa. Empezamos con un ceviche fresco y brillante, luego tataki de atún con gazpacho de betabel y mango. Un taco de camarón en tortilla de maíz azul con queso local frito fue lo más destacado. El plato fuerte, robalo a la parrilla con camarones en una rica salsa de mantequilla al champaña, estaba perfectamente cocinado. Cerró con un pastel de tres leches de cumpleaños hecho en casa con frutos rojos frescos, preparado desde cero. Un chef talentoso, comida hermosa y alguien a quien claramente le importan las personas para quienes cocina. Lo volveríamos a contratar sin dudarlo y lo recomendamos a cualquiera que busque un chef privado en Puerto Vallarta.',
    featuredMeta: 'Cena de cumpleaños en Puerto Vallarta · diciembre de 2026',
    featuredSource: 'Reserva directa · traducción del inglés',
    googleQuote: 'El Chef Franko fue mucho más allá de lo esperado para mi grupo y para mí cuando visitamos Sayulita, México, por mi cumpleaños número 30 el pasado noviembre. Él y su sous chef viajaron hasta nuestra villa para montar una cena de cuatro tiempos, con bebidas, con muchísima intención, experiencia y un emplatado precioso en cada detalle de la cena. Muchas gracias, Chef Franko, por una experiencia de cena privada increíble que no olvidaremos pronto. Si buscas una experiencia culinaria especial para tu grupo en la región de Jalisco, no busques más.',
    googleOrigin: 'Cumpleaños número 30 en Sayulita',
    googleDate: 'noviembre de 2026',
    googleSource: 'Reseña de Google · traducción del inglés',
    lisaQuote: 'Franko tenía todo listo cuando llegó (¡aunque el tráfico hizo que tardara dos horas en llegar hasta nosotros!) y nos sirvió una comida deliciosa a los 13. Tenía opciones para personas con alergias, para los niños y también para quienes no les gusta la comida picante. Después de la sopa, las enchiladas, los frijoles, el arroz, muchas opciones de salsas y aderezos, el ceviche, las bebidas especiales y el postre, ¡estábamos llenos! Todo estaba riquísimo. […] Franko es un chef de primera categoría y muy atento. ¡Recomiendo ampliamente disfrutar de una comida (o dos) con él!',
    lisaOrigin: 'Cena de fin de año en Riviera Nayarit',
    lisaDate: 'diciembre de 2026',
    gabyQuote: '¡Qué experiencia! Estuvo absolutamente delicioso. Recomiendo ampliamente a Jorge y su equipo. La comida estuvo absolutamente fantástica. El servicio fue de primera. Tuvimos una cena completa de 4 tiempos con un postre al final para celebrar un cumpleaños, e hicieron que toda la experiencia fuera inolvidable y deliciosa. Muy recomendado.',
    gabyOrigin: 'Cena de cumpleaños',
    gabyDate: 'diciembre de 2026',
    emiQuote: '¡Franko vino desde Puerto Vallarta en Nochebuena para preparar una comida increíble para mi familia! Todos los platillos estaban deliciosos y él fue un verdadero profesional. ¡Lo recomiendo ampliamente!',
    emiOrigin: 'Oakland, California',
    emiDate: 'diciembre de 2026',
    seanQuote: 'Franko fue increíble y se esforzó al máximo para asegurarse de que tuviéramos una experiencia excelente. También fue muy atento con una alergia y se las arregló para evitarla sin problemas. ¡Lo recomiendo mucho!',
    seanOrigin: 'Reno, Nevada',
    seanDate: 'diciembre de 2026',
    faqEyebrow: 'Preguntas',
    ctaEyebrow: 'Reservaciones',
    ctaTitle: 'Reserva la noche',
    ctaAccent: 'que van a recordar.',
    ctaCopy: 'Comparte la fecha, el número de invitados y la zona de tu villa. Recibirás una propuesta de menú personalizada por WhatsApp o correo.',
    reservar: 'Reservar',
    footerNote: 'Cenas privadas en Punta Mita y Riviera Nayarit',
    privacy: 'Aviso de privacidad',
    alts: {
      hero: 'El Chef Franko Salgado con su brigada culinaria',
      exp: ['Platos mexicanos con carne braseada, mole, cebolla encurtida y elote asado', 'Camarón del Pacífico en salsa de cítricos', 'Postre de autor con cono de chocolate'],
      chef: 'El Chef Franko Salgado cocinando',
    },
  },
} as const;

const EXP_IMAGES = [
  {
    src: '/assets/menu-banquete-real-720-bf38f08b.webp',
    srcSet: '/assets/menu-banquete-real-mobile-eafe0943.webp 480w, /assets/menu-banquete-real-640-1ea3ffba.webp 640w, /assets/menu-banquete-real-720-bf38f08b.webp 720w, /assets/menu-banquete-real-dc1b563c.webp 840w',
    sizes: '(max-width: 900px) calc(100vw - 44px), min(52vw, 700px)',
  },
  {
    src: '/assets/camarones-mesa-640-bed7346a.webp',
    srcSet: '/assets/camarones-mesa-480-3ce94825.webp 480w, /assets/camarones-mesa-640-bed7346a.webp 640w',
    sizes: '(max-width: 900px) calc(100vw - 44px), min(40vw, 560px)',
  },
  {
    src: '/assets/dessert_chocolate_cone-640-f5fbb875.webp',
    srcSet: '/assets/dessert_chocolate_cone-mobile.webp 480w, /assets/dessert_chocolate_cone-640-f5fbb875.webp 640w, /assets/dessert_chocolate_cone-720-64c649e8.webp 720w, /assets/dessert_chocolate_cone-desktop.webp 1024w',
    sizes: '(max-width: 900px) calc(100vw - 44px), min(40vw, 560px)',
  },
];

interface HomePageProps {
  onOpenQuote: () => void;
  onOpenAI?: () => void;
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenQuote, onOpenAI, onNavigate }) => {
  const { lang, setLang, t } = useLanguage();
  const c = copy[lang];
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [floatVisible, setFloatVisible] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const heroRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const waHref = `https://wa.me/5213221606843?text=${encodeURIComponent(t.nav.whatsappMessage)}`;

  const go = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path);
  };

  // Scroll reveals + floating booking bar + CTA depth.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add('cfs-ready');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = videoRef.current;
    let videoObserver: IntersectionObserver | null = null;
    if (video) {
      if (reduce) {
        video.pause();
        video.removeAttribute('autoplay');
      } else if ('IntersectionObserver' in window) {
        // Only play while on screen, to save battery and data.
        videoObserver = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) void video.play().catch(() => undefined);
          else video.pause();
        }, { threshold: 0.01, rootMargin: '300px 0px' });
        videoObserver.observe(video);
      }
    }
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

    let revealObserver: IntersectionObserver | null = null;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('in'));
    } else {
      revealObserver = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
      );
      items.forEach(el => revealObserver?.observe(el));
    }

    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const hero = heroRef.current;
      if (hero) setFloatVisible(hero.getBoundingClientRect().bottom < 80);
    };
    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener('scroll', requestTick, { passive: true });
    onScroll();

    return () => {
      revealObserver?.disconnect();
      videoObserver?.disconnect();
      window.removeEventListener('scroll', requestTick);
    };
  }, []);

  const navLinks: [string, string][] = [
    ['/experiencias', t.nav.experiences],
    ['/menu', t.nav.menus],
    ['/private-chef-punta-mita', t.nav.puntaMita],
    ['/private-chef-nuevo-nayarit', t.nav.nuevoNayarit],
    ['/chef-franko', t.nav.chefFranko],
    ['/galeria', t.nav.gallery],
  ];

  const Logo = () => (
    <span className="cfs-logo">
      <b>Franko Salgado</b>
      <small>{c.tagline}</small>
    </span>
  );

  return (
    <div className="cfs" ref={rootRef}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-[#0f4446] focus:text-white focus:rounded-xl"
      >
        {c.skip}
      </a>

      {/* Floating booking bar */}
      <div className={`cfs-float${floatVisible ? ' show' : ''}`} aria-hidden={!floatVisible}>
        <a href="/" onClick={event => go(event, '/')} tabIndex={floatVisible ? 0 : -1}>
          <Logo />
        </a>
        <nav aria-label={lang === 'es' ? 'Atajos' : 'Shortcuts'}>
          <a href="#experiences" tabIndex={floatVisible ? 0 : -1}>{t.nav.experiences}</a>
          <a href="#destinations" tabIndex={floatVisible ? 0 : -1}>{c.areasEyebrow}</a>
          <a href="#chef" tabIndex={floatVisible ? 0 : -1}>{c.chefEyebrow}</a>
        </nav>
        <button type="button" className="cfs-btn cfs-btn-primary" onClick={onOpenQuote} tabIndex={floatVisible ? 0 : -1}>
          {c.ctaShort}
        </button>
      </div>

      <div className="cfs-top">
        <section className="cfs-hero" ref={heroRef}>
          <picture>
            <source media="(max-width: 640px)" srcSet="/assets/chef_franko_team_mobile-c25861aa.webp 640w" sizes="100vw" type="image/webp" />
            <img
              src="/assets/chef_franko_team-1024-2653c7c9.webp"
              srcSet="/assets/chef_franko_team-1024-2653c7c9.webp 1024w, /assets/chef_franko_team-1366-b82eb680.webp 1366w, /assets/chef_franko_team-ab7bbda0.webp 1920w"
              sizes="100vw"
              alt={c.alts.hero}
              width={1024}
              height={722}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>

          <header className="cfs-nav">
            <a href="/" onClick={event => go(event, '/')}>
              <Logo />
            </a>
            <nav className="cfs-links" aria-label={lang === 'es' ? 'Principal' : 'Main'}>
              {navLinks.map(([path, label]) => (
                <a key={path} href={`${path}/`} onClick={event => go(event, path)}>
                  {label}
                </a>
              ))}
            </nav>
            <div className="cfs-actions">
              <div className="cfs-lang" role="group" aria-label={lang === 'es' ? 'Idioma' : 'Language'}>
                <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
                <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')}>ES</button>
              </div>
              {onOpenAI && (
                <button type="button" className="cfs-ai cfs-hide-sm" onClick={onOpenAI} aria-label="Franko AI">
                  <Sparkles className="h-3.5 w-3.5" /> Franko AI
                </button>
              )}
              <button type="button" className="cfs-btn cfs-btn-soft cfs-hide-sm" onClick={onOpenQuote}>
                {c.cta}
              </button>
              <button
                type="button"
                className="cfs-menu-btn"
                onClick={() => setMenuOpen(value => !value)}
                aria-label={menuOpen ? t.nav.close : t.nav.menu}
                aria-expanded={menuOpen}
                aria-controls="cfs-mobile-nav"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </header>

          {menuOpen && (
            <div id="cfs-mobile-nav" className="cfs-mobile">
              {navLinks.map(([path, label]) => (
                <a key={path} href={`${path}/`} onClick={event => go(event, path)}>
                  {label}
                </a>
              ))}
              <a href="/reservar/" onClick={event => go(event, '/reservar')}>{c.reservar}</a>
              {onOpenAI && (
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAI();
                  }}
                >
                  Franko AI
                </button>
              )}
              <button
                type="button"
                className="cfs-btn cfs-btn-primary"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenQuote();
                }}
              >
                {c.cta}
              </button>
              <a className="cfs-btn cfs-btn-wa" href={waHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          )}

          <div className="cfs-hero-copy">
            <h1>
              <span className="cfs-eyebrow">{c.h1Eyebrow}</span>
              <span className="cfs-display">
                {c.h1Before}
                <br />
                {c.h1Line2} <em>{c.h1Accent}</em>
              </span>
            </h1>
            <p className="cfs-lead">{c.lead}</p>
            <div className="cfs-hero-actions">
              <button type="button" className="cfs-btn cfs-btn-primary" onClick={onOpenQuote}>
                {c.cta} <ArrowRight className="h-4 w-4" />
              </button>
              <a id="hero-whatsapp-btn" className="cfs-btn cfs-btn-soft" href={waHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          <aside className="cfs-badge" aria-label={lang === 'es' ? 'Precio' : 'Pricing'}>
            <span>{c.badgeLabel}</span>
            <strong>{lang === 'es' ? 'Desde US$500' : 'From US$500'}</strong>
            <span>{c.badgeSub}</span>
            <hr />
            <span>{c.badgeFoot}</span>
          </aside>
        </section>
      </div>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <div className="cfs-wrap cfs-section cfs-intro">
          <div data-reveal className="cfs-intro-head">
            <span className="cfs-eyebrow">{c.introEyebrow}</span>
            <h2 className="cfs-h2">
              {c.introTitle} <em>{c.introAccent}</em>
            </h2>
          </div>
          <div data-reveal style={{ '--d': '.15s' } as React.CSSProperties}>
            <p>{c.introP1}</p>
            <p>{c.introP2}</p>
          </div>
          <figure className="cfs-video" data-reveal style={{ '--d': '.25s' } as React.CSSProperties}>
            <video
              ref={videoRef}
              muted
              loop
              playsInline
              preload="none"
              poster="/assets/tomahawk-villa-poster-b3c90279.webp"
              aria-label={c.videoAlt}
              width={540}
              height={728}
            >
              <source src="/media/tomahawk-villa-8fc8ea0b.webm" type="video/webm" />
              <source src="/media/tomahawk-villa-03034e0f.mp4" type="video/mp4" />
            </video>
            <figcaption>{c.videoCaption}</figcaption>
          </figure>
        </div>

        <div className="cfs-wrap cfs-exp" id="experiences">
          {c.exp.map((item, index) => {
            const img = EXP_IMAGES[index];
            return (
              <article
                key={item.title}
                className={`cfs-card${index === 0 ? ' big' : ''}`}
                data-reveal
                style={{ '--d': `${index * 0.12}s` } as React.CSSProperties}
              >
                <img src={img.src} srcSet={img.srcSet} sizes={img.sizes} alt={c.alts.exp[index]} loading="lazy" decoding="async" />
                <div className="txt">
                  <span className="tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <button type="button" className="go" onClick={onOpenQuote}>
                    {item.go} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Seasonal banner: remove after January 1 (see AGENTS.md). */}
        <aside className="cfs-wrap cfs-holiday" aria-label={c.holidayText}>
          <a href={`${c.holidayHref}/`} onClick={event => go(event, c.holidayHref)}>
            <span className="tag">{c.holidayTag}</span>
            <span className="txt">{c.holidayText}</span>
            <span className="go">{c.holidayCta}</span>
          </a>
        </aside>

        <section className="cfs-inc" aria-labelledby="cfs-inc-title">
          <div className="cfs-wrap grid">
            <div data-reveal>
              <span className="cfs-eyebrow">{c.incEyebrow}</span>
              <h2 id="cfs-inc-title" className="cfs-h2">{c.incTitle}</h2>
              <p className="cfs-inc-lead">{c.incLead}</p>
              <p className="cfs-inc-price">{c.incPrice}</p>
              <a className="cfs-inc-link" href="/menu/" onClick={event => go(event, '/menu')}>{c.incCta}</a>
            </div>
            <ul>
              {c.inc.map(([title, desc], index) => (
                <li key={title} data-reveal style={{ '--d': `${index * 0.1}s` } as React.CSSProperties}>
                  <b>{title}</b>
                  <span>{desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cfs-wrap cfs-section" id="destinations" aria-labelledby="cfs-areas-title">
          <div className="cfs-areas-head">
            <div data-reveal>
              <span className="cfs-eyebrow">{c.areasEyebrow}</span>
              <h2 id="cfs-areas-title" className="cfs-h2">{c.areasTitle}</h2>
            </div>
            <div data-reveal style={{ '--d': '.12s' } as React.CSSProperties}>
              <p>{c.areasLead}</p>
              <a id="areas-whatsapp-link" href={waHref} target="_blank" rel="noopener noreferrer">{c.areasCta}</a>
            </div>
          </div>
          <div className="cfs-areas">
            {t.home.destinations.map((dest, index) => (
              <div key={dest.name} className="cfs-area" data-reveal style={{ '--d': `${index * 0.12}s` } as React.CSSProperties}>
                <span className="tag">{dest.tag}</span>
                <h3>{dest.name}</h3>
                <p>{dest.desc}</p>
                <a href={`${dest.href}/`} onClick={event => go(event, dest.href)}>
                  {dest.cta} →
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="cfs-wrap cfs-chef" id="chef" aria-labelledby="cfs-chef-title">
          <img
            data-reveal
            src="/assets/chef_franko_portrait-desktop.webp"
            srcSet="/assets/chef_franko_portrait-mobile.webp 480w, /assets/chef_franko_portrait-desktop.webp 840w"
            sizes="(max-width: 900px) 92vw, 46vw"
            alt={c.alts.chef}
            loading="lazy"
            decoding="async"
          />
          <div data-reveal style={{ '--d': '.15s' } as React.CSSProperties}>
            <span className="cfs-eyebrow">{c.chefEyebrow}</span>
            <h2 id="cfs-chef-title" className="cfs-h2">{c.chefTitle}</h2>
            <p>{c.chefP1}</p>
            <p>{c.chefP2}</p>
            <a className="cfs-link" href="/chef-franko/" onClick={event => go(event, '/chef-franko')}>
              {c.chefLink}
            </a>
          </div>
        </section>

        <section className="cfs-wrap cfs-section cfs-reviews" aria-labelledby="cfs-reviews-title">
          <div data-reveal className="cfs-reviews-head">
            <span className="cfs-eyebrow">{c.reviewsEyebrow}</span>
            <h2 id="cfs-reviews-title" className="cfs-h2">{c.reviewsTitle}</h2>
            <p>
              <span className="cfs-stars" aria-hidden="true">★★★★★</span> {c.reviewsSummary}
            </p>
          </div>
          <div className="cfs-reviews-grid">
            <figure className="cfs-review cfs-review-featured" data-reveal>
              <span className="cfs-stars" role="img" aria-label={c.reviewsStarsLabel}>★★★★★</span>
              <blockquote>“{c.featuredQuote}”</blockquote>
              <figcaption>
                <b>Charles</b>
                <span>{c.featuredMeta}</span>
                <span className="cfs-review-src">{c.featuredSource}</span>
              </figcaption>
            </figure>
            {[
              [`“${c.lisaQuote}”`, 'Lisa', c.lisaOrigin, c.lisaDate, c.reviewsSource],
              [`“${c.googleQuote}”`, 'Mona M.', c.googleOrigin, c.googleDate, c.googleSource],
              [`“${c.gabyQuote}”`, 'Gaby V.', c.gabyOrigin, c.gabyDate, c.googleSource],
              [`“${c.emiQuote}”`, 'Emi', c.emiOrigin, c.emiDate, c.reviewsSource],
              [`“${c.seanQuote}”`, 'Sean', c.seanOrigin, c.seanDate, c.reviewsSource],
              [t.home.testimonialQuote3, t.home.testimonialAuthor3, t.home.testimonialOrigin3, t.home.testimonialDate3, c.reviewsSource],
              [t.home.testimonialQuote2, t.home.testimonialAuthor2, t.home.testimonialOrigin2, t.home.testimonialDate2, c.reviewsSource],
              [t.home.testimonialQuote, t.home.testimonialAuthor, t.home.testimonialOrigin, t.home.testimonialDate, c.reviewsSource],
            ].map(([quote, author, origin, date, source], index) => (
              <figure key={author} className="cfs-review" data-reveal style={{ '--d': `${index * 0.1}s` } as React.CSSProperties}>
                <span className="cfs-stars" role="img" aria-label={c.reviewsStarsLabel}>★★★★★</span>
                <blockquote>{quote}</blockquote>
                <figcaption>
                  <b>{author}</b>
                  <span>{origin} · {date}</span>
                  <span className="cfs-review-src">{source}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="cfs-reviews-link" data-reveal>
            <a className="cfs-link" href="https://www.airbnb.com/services/7091185" target="_blank" rel="noopener noreferrer">
              {c.reviewsLink}
            </a>
          </p>
        </section>

        <section className="cfs-wrap cfs-faq" aria-labelledby="cfs-faq-title">
          <div data-reveal>
            <span className="cfs-eyebrow">{c.faqEyebrow}</span>
            <h2 id="cfs-faq-title" className="cfs-h2">{t.home.faqTitle}</h2>
          </div>
          <div data-reveal style={{ '--d': '.12s' } as React.CSSProperties}>
            {t.home.faqs.map(faq => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cfs-cta" aria-labelledby="cfs-cta-title">
          <ShaderBackground className="cfs-cta-shader" />
          <div className="cfs-wrap" data-reveal>
            <span className="cfs-eyebrow">{c.ctaEyebrow}</span>
            <h2 id="cfs-cta-title" className="cfs-h2">
              {c.ctaTitle}
              <br />
              <em>{c.ctaAccent}</em>
            </h2>
            <p>{c.ctaCopy}</p>
            <div className="cfs-cta-actions">
              <button type="button" className="cfs-btn cfs-btn-primary" onClick={onOpenQuote}>
                {c.cta} <ArrowRight className="h-4 w-4" />
              </button>
              <a className="cfs-btn cfs-btn-wa" href={waHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="cfs-footer">
        <div className="cfs-wrap">
          <div>
            <Logo />
            <p style={{ margin: '10px 0 0' }}>{c.footerNote}</p>
          </div>
          <nav aria-label="Footer">
            {navLinks.map(([path, label]) => (
              <a key={path} href={`${path}/`} onClick={event => go(event, path)}>
                {label}
              </a>
            ))}
            <a href="/privacy/" onClick={event => go(event, '/privacy')}>{c.privacy}</a>
          </nav>
          <div>
            <a href={waHref} target="_blank" rel="noopener noreferrer">+52 322 160 6843</a>
            <p style={{ margin: '6px 0 0' }}>© {new Date().getFullYear()} Chef Franko Salgado</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
