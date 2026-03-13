'use client';

import { motion } from 'framer-motion';
import { studioData } from '@/data/studio';
import ContactForm from '@/components/ContactForm';
import AnimatedSection from '@/components/AnimatedSection';

export default function ContactPage() {
  return (
    <div className="pt-40 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 mb-32">
        <div>
           <AnimatedSection>
             <h1 className="text-[12vw] leading-[0.8] font-serif font-regular mix-blend-difference mb-24">
                Get<br/>
                <span className="italic font-light text-stone-400">In Touch</span>
             </h1>
           </AnimatedSection>
           
           <AnimatedSection delay={0.2}>
              <div className="space-y-12">
                 <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Email</h3>
                    <a href={`mailto:${studioData.contact.email}`} className="text-3xl md:text-4xl hover:underline decoration-1 underline-offset-4">{studioData.contact.email}</a>
                 </div>
                 
                 <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Phone</h3>
                    <p className="text-3xl md:text-4xl font-serif">{studioData.contact.phone}</p>
                 </div>
                 
                 <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Address</h3>
                    <p className="text-xl md:text-2xl font-light text-stone-600 dark:text-stone-300 max-w-sm">{studioData.contact.address}</p>
                 </div>
              </div>
           </AnimatedSection>
        </div>

        <AnimatedSection delay={0.4} type="slide-left" className="border border-stone-200 dark:border-stone-800 p-8 md:p-12 h-fit relative overflow-hidden bg-white/50 dark:bg-black/50 backdrop-blur-sm">
           <h2 className="text-3xl font-serif mb-8">Send a Message</h2>
           <ContactForm />
        </AnimatedSection>
      </div>
    </div>
  );
}
