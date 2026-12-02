import React from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin, Sparkles, ArrowRight } from 'lucide-react';

interface ValuePropositionProps { onOpenQuote: () => void; }
const pillars = [
 {icon:Heart,title:'Made for your occasion',description:'Your experience is planned around your gathering, preferences and dietary needs.'},
 {icon:MapPin,title:'At home in your destination',description:'Enjoy private dining in your villa, residence or chosen setting.'},
 {icon:Sparkles,title:'Personal, attentive service',description:'Chef Franko and the experience stay focused on your guests, your privacy and the moment you came to celebrate.'}
];
export const ValueProposition: React.FC<ValuePropositionProps> = ({onOpenQuote}) => (
<section className="relative bg-[#0b2a2b] py-20 lg:py-28 border-b border-[#1d4e50]/80 text-[#eef3f1]">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="text-center max-w-3xl mx-auto mb-14">
   <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">Every detail, <span className="italic text-[#ebd6ac]">thoughtfully hosted.</span></h2>
   <p className="mt-4 text-[#a9bfbc] text-lg">Private hospitality that feels personal from the first conversation to the final course.</p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
   {pillars.map((p,i)=>{const Icon=p.icon;return <motion.div key={p.title} className="p-8 rounded-2xl bg-[#0f3537] border border-[#1d4e50]" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}>
    <Icon className="w-7 h-7 text-[#ebd6ac] mb-5"/><h3 className="font-serif text-xl text-white mb-3">{p.title}</h3><p className="text-[#a9bfbc] leading-relaxed">{p.description}</p>
   </motion.div>})}
  </div>
  <div className="mt-12 text-center"><button onClick={onOpenQuote} className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-[#e2c48f] via-[#ebd6ac] to-[#b89263] text-[#0b2a2b] font-bold">Plan Your Private Dining Experience <ArrowRight className="w-4 h-4"/></button></div>
 </div>
</section>);
