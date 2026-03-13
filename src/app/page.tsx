'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { studioData } from '@/data/studio';
import ProjectCard from '@/components/ProjectCard';
import AnimatedSection from '@/components/AnimatedSection';
import CreativeHero from '@/components/CreativeHero';
import InteractiveMarquee from '@/components/InteractiveMarquee';
import InteractiveServices from '@/components/InteractiveServices';

export default function Home() {
  return (
    <div className="flex flex-col bg-stone-50 dark:bg-[#121212] overflow-x-hidden">
      
      {/* Hero Section */}
      <CreativeHero />

      {/* Marquee Separator */}
      <InteractiveMarquee />

      {/* Philosophy Statement */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto w-full relative z-10">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-32 md:py-48">
            <div className="sticky top-32 self-start">
              <AnimatedSection>
                 <h2 className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-8">Philosophy</h2>
                 <div className="w-12 h-[1px] bg-stone-900 dark:bg-stone-100 mb-8" />
                 <p className="text-lg text-stone-600 dark:text-stone-400 max-w-md">
                   {studioData.description}
                 </p>
              </AnimatedSection>
            </div>
            
            <AnimatedSection delay={0.2} type="fade-in">
               <p className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1] indent-12 md:indent-24">
                  &quot;{studioData.philosophy}&quot;
               </p>
               <div className="mt-12 flex justify-end">
                 <Link href="/about" className="text-sm font-bold uppercase tracking-widest hover:underline underline-offset-4 decoration-1">
                   Read our story ↗
                 </Link>
               </div>
            </AnimatedSection>
         </div>
      </section>

      {/* Featured Projects */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto w-full pb-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-stone-200 dark:border-stone-800 pb-12">
          <AnimatedSection>
            <h2 className="text-[12vw] lg:text-[10vw] leading-[0.8] font-serif text-stone-900 dark:text-stone-100 tracking-tight">
              Selected<br/><span className="text-stone-300 dark:text-stone-700 italic pr-4">Works</span>
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2} className="md:mb-4 shrink-0">
             <Link href="/projects" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-stone-500 transition-colors">
                View All Projects
                <span className="block w-2 h-2 bg-black dark:bg-white rounded-full group-hover:scale-75 transition-transform" />
             </Link>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-x-24 gap-y-32">
           {studioData.projects.slice(0, 4).map((project, index) => (
             <div key={project.id} className={`${index % 2 === 1 ? "md:mt-48" : ""} group`}>
               <AnimatedSection delay={index * 0.1} type="fade-up" className="relative">
                 <div className="absolute -left-12 top-0 text-[10rem] font-serif text-stone-100 dark:text-stone-800 -z-10 leading-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 select-none">
                    0{index + 1}
                 </div>
                 <ProjectCard project={project} />
               </AnimatedSection>
             </div>
           ))}
        </div>
      </section>

      {/* Services List - Interactive */}
      <InteractiveServices />
      
      {/* Call to Action */}
      <section className="py-32 px-6 md:px-12 text-center bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900">
         <AnimatedSection type="zoom-in">
           <h2 className="text-4xl md:text-6xl font-serif mb-8">Ready to start your project?</h2>
           <p className="text-stone-400 dark:text-stone-600 mb-12 max-w-xl mx-auto text-lg font-light">
             Let&apos;s create something extraordinary together. Reach out to discuss your vision.
           </p>
           <Link 
             href="/contact" 
             className="inline-block px-12 py-5 border border-stone-500 rounded-full hover:bg-white hover:text-black dark:hover:bg-black dark:hover:text-white transition-all duration-300 text-sm font-bold uppercase tracking-widest"
           >
             Get in Touch
           </Link>
         </AnimatedSection>
      </section>

    </div>
  );
}
