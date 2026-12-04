import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { contactConfig, PROVISIONS_URL } from '../lib/contactConfig';
import { useLanguage } from '../lib/i18n';

interface FooterProps { onNavigate?: (path: string) => void; }

const copy = {
  en: {
    role: 'Private Chef',
    tagline: 'Private dining, thoughtfully hosted.',
    about: 'Chef Franko Salgado creates private dining experiences for villas, residences and destination stays in Puerto Vallarta, Punta Mita and Nuevo Nayarit.',
    explore: 'Explore',
    contact: 'Contact',
    privacy: 'Privacy Notice',
    provisions: 'Villa Provisions',
    links: [
      ['/experiencias', 'Experiences'],
      ['/private-chef-punta-mita', 'Private Chef Punta Mita'],
      ['/private-chef-nuevo-nayarit', 'Private Chef Nuevo Nayarit'],
      ['/menu', 'Menus'],
      ['/chef-franko', 'About Chef Franko'],
      ['/galeria', 'Gallery'],
      ['/concierge', 'For Concierges'],
    ],
    reserve: ['/reservar', 'Request an Experience'],
    privacyPath: '/privacy',
  },
  es: {
    role: 'Chef Privado',
    tagline: 'Cenas privadas, atendidas con detalle.',
    about: 'El Chef Franko Salgado crea experiencias gastronómicas privadas para villas, residencias y estancias vacacionales en Puerto Vallarta, Punta Mita y Nuevo Nayarit.',
    explore: 'Explorar',
    contact: 'Contacto',
    privacy: 'Aviso de Privacidad',
    provisions: 'Provisiones para villas',
    links: [
      ['/es/experiencias', 'Experiencias'],
      ['/es/chef-privado-punta-mita', 'Chef privado en Punta Mita'],
      ['/es/chef-privado-nuevo-nayarit', 'Chef privado en Nuevo Nayarit'],
      ['/es/menu', 'Menús'],
      ['/es/chef-franko', 'Conoce al Chef Franko'],
      ['/es/galeria', 'Galería'],
      ['/es/concierge', 'Para concierges'],
    ],
    reserve: ['/es/reservar', 'Solicitar una experiencia'],
    privacyPath: '/es/privacy',
  },
} as const;

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { lang } = useLanguage();
  const c = copy[lang];
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (onNavigate) { e.preventDefault(); onNavigate(path); }
  };
  return (
    <footer className="bg-[#082223] text-[#a9bfbc] py-16 border-t border-[#1d4e50]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-2xl font-bold text-white">Franko Salgado <span className="text-[#e2c48f] text-xs font-sans uppercase tracking-[0.3em]">{c.role}</span></h3>
          <h4 className="font-serif text-xl text-white mt-5">{c.tagline}</h4>
          <p className="text-sm mt-3 leading-relaxed">{c.about}</p>
        </div>
        <div className="space-y-3 text-sm">
          <h4 className="text-white uppercase tracking-widest text-xs">{c.explore}</h4>
          {c.links.map(([path, label]) => (
            <p key={path}><a href={`${path}/`} onClick={e => go(e, path)} className="hover:text-[#ebd6ac]">{label}</a></p>
          ))}
          <p><a href={`${c.reserve[0]}/`} onClick={e => go(e, c.reserve[0])} className="text-[#ebd6ac] font-semibold">{c.reserve[1]}</a></p>
          <p><a href={PROVISIONS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#ebd6ac]">{c.provisions}</a></p>
        </div>
        <div className="text-sm space-y-3">
          <h4 className="text-white uppercase tracking-widest text-xs">{c.contact}</h4>
          {contactConfig.email && (
            <div className="flex gap-2 items-center"><Mail className="w-4 h-4 text-[#e2c48f]" /><a href={'mailto:' + contactConfig.email} className="hover:text-[#ebd6ac]">{contactConfig.email}</a></div>
          )}
          <div className="flex gap-2 items-center"><Phone className="w-4 h-4 text-[#e2c48f]" /><a href={contactConfig.whatsappUrl} className="hover:text-[#ebd6ac]">{contactConfig.phoneDisplay}</a></div>
          <div className="flex gap-2 items-center"><MapPin className="w-4 h-4 text-[#e2c48f]" /><span>{contactConfig.locationCoverage}</span></div>
          <p className="text-xs text-[#a9bfbc] pt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Chef Franko Salgado. The Art of Living.</span>
            <span aria-hidden="true">•</span>
            <a href={`${c.privacyPath}/`} onClick={e => go(e, c.privacyPath)} className="hover:text-[#ebd6ac] underline underline-offset-2">{c.privacy}</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
