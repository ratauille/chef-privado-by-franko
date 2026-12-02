import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ArrowRight } from 'lucide-react';

interface TestimonialsProps { onOpenQuote?: () => void; }
export const Testimonials: React.FC<TestimonialsProps> = ({onOpenQuote}) => (
<section id="testimonios" className="py-24 bg-[#0b2a2b] text-[#eef3f1] border-b border-[#1d4e50]/80">
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
  <MessageSquare className="w-6 h-6 text-[#ebd6ac] mx-auto mb-5"/>
  <p className="text-xs uppercase tracking-[0.2em] text-[#ebd6ac]">Guest Review · Private Birthday Dinner</p>
  <motion.blockquote className="mt-6 font-serif text-2xl sm:text-4xl font-light leading-relaxed text-white" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
   “We had the pleasure of having Private Chef Franco prepare a very special dinner for my boyfriend’s 60th birthday, and it was truly an unforgettable experience!”
  </motion.blockquote>
  <p className="mt-6 text-[#c9d8d5]">Eva · September 2026</p><p className="text-xs text-[#8fa8a5] mt-1">Verified Airbnb booking</p>
  {onOpenQuote && <button onClick={onOpenQuote} className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#e2c48f] text-[#0b2a2b] font-bold">Create Your Own Celebration <ArrowRight className="w-4 h-4"/></button>}
 </div>
</section>);
