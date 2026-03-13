'use client';

import { motion } from 'framer-motion';
import { studioData } from '@/data/studio';
import AnimatedSection from '@/components/AnimatedSection';

export default function AboutPage() {
  return (
    <div className="pt-40 pb-32 px-6 md:px-12 max-w-[1920px] mx-auto">
      
      {/* Intro */}
      <AnimatedSection>
        <h1 className="text-[12vw] leading-[0.8] font-serif font-regular mix-blend-difference mb-24">
            Our<br/>
            <span className="italic font-light text-stone-400">Story</span>
         </h1>
      </AnimatedSection>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-40">
        <AnimatedSection>
           <p className="text-xl md:text-2xl font-light leading-relaxed">
              {studioData.description}
           </p>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
           <div className="border-l-2 border-stone-200 dark:border-stone-800 pl-8">
              <p className="text-3xl md:text-4xl font-serif italic text-stone-800 dark:text-stone-200">
                &quot;{studioData.philosophy}&quot;
              </p>
           </div>
        </AnimatedSection>
      </div>

      {/* Design Process */}
      <section className="mb-40">
        <AnimatedSection className="mb-24 border-t border-stone-200 dark:border-stone-800 pt-12">
          <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-4">Process</h2>
          <p className="text-4xl md:text-6xl font-serif">How we create.</p>
        </AnimatedSection>

        <div className="relative border-l border-stone-200 dark:border-stone-800 ml-4 md:ml-0">
          {studioData.designProcess.map((step, index) => (
            <div key={step.step} className="grid grid-cols-1 md:grid-cols-12 mb-24 last:mb-0 relative">
               
               <div className="hidden md:block absolute -left-[5px] top-3 w-2.5 h-2.5 bg-stone-900 dark:bg-stone-100 rounded-full" />

               <div className="md:col-span-1 md:text-right pr-8 pt-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-stone-400">0{step.step}</span>
               </div>
               
               <div className="md:col-span-11 pl-8 md:pl-0">
                  <AnimatedSection delay={index * 0.1}>
                     <h3 className="text-3xl md:text-4xl font-serif mb-4">{step.title}</h3>
                     <p className="text-lg text-stone-600 dark:text-stone-400 max-w-2xl font-light">
                        {step.description}
                     </p>
                  </AnimatedSection>
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
