import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { contactConfig } from '../lib/contactConfig';
interface FooterProps { onNavigate?:(path:string)=>void; }
export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
 const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
  if (onNavigate) { e.preventDefault(); onNavigate(path); }
 };
 return <footer className="bg-[#082223] text-[#a9bfbc] py-16 border-t border-[#1d4e50]/80">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
   <div><h3 className="font-serif text-2xl font-bold text-white">Franko Salgado <span className="text-[#e2c48f] text-xs font-sans uppercase tracking-[0.3em]">Private Chef</span></h3><h4 className="font-serif text-xl text-white mt-5">Private dining, thoughtfully hosted.</h4><p className="text-sm mt-3 leading-relaxed">Chef Franko Salgado creates private dining experiences for villas, residences and destination stays in Puerto Vallarta, Punta Mita and Nuevo Nayarit.</p></div>
   <div className="space-y-3 text-sm"><h4 className="text-white uppercase tracking-widest text-xs">Explore</h4><p><a href="/experiencias" onClick={e=>go(e,'/experiencias')} className="hover:text-[#ebd6ac]">Experiences</a></p><p><a href="/private-chef-punta-mita" onClick={e=>go(e,'/private-chef-punta-mita')} className="hover:text-[#ebd6ac]">Private Chef Punta Mita</a></p><p><a href="/private-chef-nuevo-nayarit" onClick={e=>go(e,'/private-chef-nuevo-nayarit')} className="hover:text-[#ebd6ac]">Private Chef Nuevo Nayarit</a></p><p><a href="/menu" onClick={e=>go(e,'/menu')} className="hover:text-[#ebd6ac]">Menus</a></p><p><a href="/chef-franko" onClick={e=>go(e,'/chef-franko')} className="hover:text-[#ebd6ac]">About Chef Franko</a></p><p><a href="/galeria" onClick={e=>go(e,'/galeria')} className="hover:text-[#ebd6ac]">Gallery</a></p><p><a href="/concierge" onClick={e=>go(e,'/concierge')} className="hover:text-[#ebd6ac]">For Concierges</a></p><p><a href="/reservar" onClick={e=>go(e,'/reservar')} className="text-[#ebd6ac] font-semibold">Request an Experience</a></p></div>
   <div className="text-sm space-y-3"><h4 className="text-white uppercase tracking-widest text-xs">Contact</h4>{contactConfig.email && (<div className="flex gap-2 items-center"><Mail className="w-4 h-4 text-[#e2c48f]"/><a href={"mailto:" + contactConfig.email} className="hover:text-[#ebd6ac]">{contactConfig.email}</a></div>)}<div className="flex gap-2 items-center"><Phone className="w-4 h-4 text-[#e2c48f]"/><a href={contactConfig.whatsappUrl} className="hover:text-[#ebd6ac]">{contactConfig.phoneDisplay}</a></div><div className="flex gap-2 items-center"><MapPin className="w-4 h-4 text-[#e2c48f]"/><span>{contactConfig.locationCoverage}</span></div><p className="text-xs text-[#a9bfbc] pt-4 flex flex-wrap items-center gap-x-3 gap-y-1"><span>© {new Date().getFullYear()} Chef Franko Salgado. The Art of Living.</span><span>•</span><a href="/privacy" onClick={e=>go(e,'/privacy')} className="hover:text-[#ebd6ac] underline underline-offset-2">Aviso de Privacidad</a></p></div>
  </div>
 </footer>;
};
