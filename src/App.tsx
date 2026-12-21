import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Sparkles } from 'lucide-react';
import { HomePage } from './components/HomePage';
// Concierge styles ship with the main stylesheet so the prerendered page paints styled (no layout shift).
import './styles/concierge.css';
import { LanguageProvider, useLanguage } from './lib/i18n';
import { pageMetadata, siteUrl } from './lib/pageMetadata';
import { servicePages } from './lib/servicePages';

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

// Lazy-loaded components for optimal bundle splitting and fast mobile LCP
const Navbar = lazy(() => import('./components/Navbar').then(m => ({ default: m.Navbar })));
const MenuPage = lazy(() => import('./components/MenuPage').then(m => ({ default: m.MenuPage })));
const LocationLandingPage = lazy(() => import('./components/LocationLandingPage').then(m => ({ default: m.LocationLandingPage })));
const ServiceLandingPage = lazy(() => import('./components/ServiceLandingPage').then(m => ({ default: m.ServiceLandingPage })));
const Experiences = lazy(() => import('./components/Experiences').then(m => ({ default: m.Experiences })));
const ChefBio = lazy(() => import('./components/ChefBio').then(m => ({ default: m.ChefBio })));
const Footer = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const AdminDashboard = lazy(() => import('./components/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const ArtGallery = lazy(() => import('./components/ArtGallery').then(m => ({ default: m.ArtGallery })));
const ReservationPage = lazy(() => import('./components/ReservationPage').then(m => ({ default: m.ReservationPage })));
const ConciergePage = lazy(() => import('./components/ConciergePage').then(m => ({ default: m.ConciergePage })));
const PrivacyPage = lazy(() => import('./components/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const QuoteModal = lazy(() => import('./components/QuoteModal').then(m => ({ default: m.QuoteModal })));
const FrankoAIChatModal = lazy(() => import('./components/FrankoAIChatModal').then(m => ({ default: m.FrankoAIChatModal })));

const LoadingSpinner = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#0b2a2b] text-[#a9bfbc] space-y-4">
    <div className="w-10 h-10 border-2 border-[#1d4e50] border-t-[#e2c48f] rounded-full animate-spin" />
    <p className="text-xs font-mono uppercase tracking-widest text-[#8fa8a5]">Chef Franko Salgado...</p>
  </div>
);

const normalizePathname = (path: string) => {
  const normalized = path.replace(/\/+$/, '');
  return normalized || '/';
};

const isSpanishPath = (path: string) => path === '/es' || path.startsWith('/es/');

// Spanish URL aliases: /es/* renders the same page as its English counterpart.
// The two location slugs differ between languages, so map them explicitly.
const ES_ROUTE_ALIASES: Record<string, string> = {
  '/es/chef-privado-punta-mita': '/private-chef-punta-mita',
  '/es/chef-privado-nuevo-nayarit': '/private-chef-nuevo-nayarit',
  '/es/chef-privado-puerto-vallarta': '/private-chef-puerto-vallarta',
  '/es/cena-privada-en-villa': '/private-villa-dinner',
  '/es/cena-romantica-puerto-vallarta': '/romantic-dinner-puerto-vallarta',
  '/es/clases-de-cocina-puerto-vallarta': '/cooking-classes-puerto-vallarta',
  '/es/chef-privado-navidad-ano-nuevo-puerto-vallarta': '/christmas-new-year-private-chef-puerto-vallarta',
};

const resolveRoutePath = (path: string) => {
  if (ES_ROUTE_ALIASES[path]) return ES_ROUTE_ALIASES[path];
  if (path === '/es') return '/';
  if (path.startsWith('/es/')) return path.slice(3);
  return path;
};

const FloatingFrankoAIButton: React.FC<{ onClick: () => void; hidden?: boolean }> = ({ onClick, hidden }) => {
  const { lang } = useLanguage();
  return (
    <button
      id="franko-ai-trigger"
      type="button"
      onClick={onClick}
      aria-label={lang === 'en' ? 'Open Franko AI Assistant' : 'Abrir asistente Franko AI'}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden ? 'true' : undefined}
      className={`fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] right-[calc(1.25rem+env(safe-area-inset-right,0px))] z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e2c48f] via-[#ebd6ac] to-[#b89263] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0b2a2b] shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e2c48f] focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950 ${
        hidden ? 'invisible pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <Sparkles className="w-4 h-4 shrink-0" />
      <span>Franko AI</span>
    </button>
  );
};

interface AppProps {
  initialPath?: string;
}

function AppContent({ initialPath }: AppProps) {
  const { lang } = useLanguage();
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [pathname, setPathname] = useState(
    normalizePathname(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );
  // Keep the raw pathname for metadata/canonical URLs while rendering its English route alias.
  const routePath = resolveRoutePath(pathname);
  const route = routePath;

  useEffect(() => {
    const handlePopState = () => setPathname(normalizePathname(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    // Spanish pages carry their own prerendered <head>; don't overwrite it with the English metadata.
    if (!pageMetadata[pathname] && isSpanishPath(pathname)) return;
    const page = pageMetadata[pathname] ?? (pathname === '/' ? pageMetadata['/'] : {
      title: 'Página no disponible | Chef Franko Salgado',
      description: 'La página solicitada no está disponible en Chef Franko Salgado.',
      noIndex: true,
    });
    if (!page) return;
    const canonicalUrl = `${siteUrl}${pathname === '/' ? '/' : `${pathname}/`}`;

    document.title = page.title;
    if (page.lang) document.documentElement.lang = page.lang;
    setMeta('name', 'description', page.description);
    setMeta('name', 'robots', page.noIndex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', page.title);
    setMeta('property', 'og:description', page.description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', page.title);
    setMeta('name', 'twitter:description', page.description);
    setMeta('property', 'og:image:alt', page.ogImageAlt ?? 'Private luxury dining and catering in Puerto Vallarta and Punta Mita');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
  }, [pathname]);

  const navigateTo = (path: string) => {
    const normalizedPath = normalizePathname(path);
    window.history.pushState({}, '', normalizedPath === '/' ? '/' : `${normalizedPath}/`);
    setPathname(normalizedPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteFromAI = () => {
    setAiChatOpen(false);
    setQuoteOpen(true);
  };

  const skipLink = (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#e2c48f] focus:text-black focus:font-bold focus:rounded-md focus:shadow-lg focus:outline-none"
    >
      {lang === 'en' ? 'Skip to main content' : 'Saltar al contenido principal'}
    </a>
  );

  const globalOverlays = (
    <>
      <FloatingFrankoAIButton hidden={aiChatOpen || route === '/' || route === '/concierge'} onClick={() => setAiChatOpen(true)} />
      <Suspense fallback={null}>
        {quoteOpen && <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />}
        {aiChatOpen && (
          <FrankoAIChatModal
            isOpen={aiChatOpen}
            onClose={() => setAiChatOpen(false)}
            onOpenQuote={handleOpenQuoteFromAI}
          />
        )}
      </Suspense>
    </>
  );

  // Route 1: /admin
  if (route === '/admin' || route.startsWith('/admin')) {
    return (
      <Suspense fallback={<LoadingSpinner />}>
        <AdminDashboard />
      </Suspense>
    );
  }

  // Route 2: /galeria
  if (routePath === '/galeria') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="pt-4 outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <ArtGallery isFullView onOpenQuote={() => setQuoteOpen(true)} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route 3: /experiencias
  if (routePath === '/experiencias') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="pt-4 outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <Experiences isFullView onOpenQuote={() => setQuoteOpen(true)} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route 4: /chef-franko
  if (routePath === '/chef-franko') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="pt-4 outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <ChefBio isFullView onOpenQuote={() => setQuoteOpen(true)} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route 5: /menu
  if (routePath === '/menu') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <MenuPage />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route 6: /reservar
  if (routePath === '/reservar') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <ReservationPage />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route: /concierge (partner program for villa concierges)
  if (route === '/concierge') {
    return (
      <>
        <Suspense fallback={<LoadingSpinner />}>
          <ConciergePage onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </>
    );
  }

  // Route: /privacy
  if (route === '/privacy') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <PrivacyPage onNavigate={navigateTo} onOpenQuote={() => setQuoteOpen(true)} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Routes: /private-chef-punta-mita, /private-chef-nuevo-nayarit & /private-chef-puerto-vallarta
  if (routePath === '/private-chef-punta-mita' || routePath === '/private-chef-nuevo-nayarit' || routePath === '/private-chef-puerto-vallarta') {
    const locationKey =
      routePath === '/private-chef-punta-mita'
        ? 'puntaMita'
        : routePath === '/private-chef-nuevo-nayarit'
        ? 'nuevoNayarit'
        : 'puertoVallarta';
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <LocationLandingPage
              locationKey={locationKey}
              onOpenQuote={() => setQuoteOpen(true)}
              onNavigate={navigateTo}
            />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Routes: /private-villa-dinner, /romantic-dinner-puerto-vallarta & /cooking-classes-puerto-vallarta
  const servicePage = servicePages.find(page => page.route === routePath);
  if (servicePage) {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Suspense fallback={<LoadingSpinner />}>
            <ServiceLandingPage page={servicePage} onNavigate={navigateTo} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route 7: 404 / Página no disponible
  if (routePath !== '/') {
    return (
      <div className="min-h-screen bg-[#0b2a2b] text-[#eef3f1] font-sans selection:bg-[#e2c48f] selection:text-black">
        {skipLink}
        <Suspense fallback={null}>
          <Navbar
            currentPath={routePath}
            onNavigate={navigateTo}
            onOpenQuote={() => setQuoteOpen(true)}
            onOpenAI={() => setAiChatOpen(true)}
          />
        </Suspense>
        <main id="main-content" tabIndex={-1} className="py-24 px-4 text-center outline-none">
          <div className="max-w-md mx-auto space-y-6">
            <span className="text-[#e2c48f] text-xs font-mono uppercase tracking-[0.2em]">404 · Error</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-white">
              {lang === 'en' ? 'Page Not Found' : 'Página no disponible'}
            </h1>
            <p className="text-[#a9bfbc] text-sm leading-relaxed">
              {lang === 'en'
                ? 'The requested page is currently unavailable or does not exist.'
                : 'La página solicitada no está disponible o no existe en este momento.'}
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('/')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#e2c48f] to-[#b89263] text-[#0b2a2b] font-bold text-sm shadow-md hover:brightness-110 transition-all"
              >
                {lang === 'en' ? 'Back to Home' : 'Volver al Inicio'}
              </button>
              <button
                type="button"
                onClick={() => navigateTo('/menu')}
                className="px-6 py-3 rounded-xl bg-[#0f3537] border border-[#2b6163] text-[#c9d8d5] text-sm hover:text-white transition-colors"
              >
                {lang === 'en' ? 'View Menus' : 'Ver Menús'}
              </button>
            </div>
          </div>
        </main>
        <Suspense fallback={null}>
          <Footer onNavigate={navigateTo} />
        </Suspense>
        {globalOverlays}
      </div>
    );
  }

  // Route 8: / (Homepage SPA)
  return (
    <>
      <HomePage
        onOpenQuote={() => setQuoteOpen(true)}
        onOpenAI={() => setAiChatOpen(true)}
        onNavigate={navigateTo}
      />
      {globalOverlays}
    </>
  );
}

export function App({ initialPath }: AppProps) {
  const startPath = normalizePathname(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'));
  return (
    <LanguageProvider initialLang={isSpanishPath(startPath) ? 'es' : 'en'}>
      <AppContent initialPath={initialPath} />
    </LanguageProvider>
  );
}

export default App;
