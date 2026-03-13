'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { studioData } from '@/data/studio';
import ProjectCard from '@/components/ProjectCard';
import AnimatedSection from '@/components/AnimatedSection';

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* Hero Section */}
      <section className="relative px-6 md:px-12 pt-32 h-[95vh] flex flex-col justify-end pb-32">
        <div className="max-w-[1920px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          
          <div className="lg:col-span-8 relative z-10">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12vw] leading-[0.8] font-serif font-regular tracking-tight text-stone-900 dark:text-stone-100 mix-blend-exclusion"
            >
              Shaping<br/>
              <span className="italic font-light text-stone-400 dark:text-stone-600">Spaces,</span><br/>
              Transforming<br/>
              <span className="italic font-light text-stone-400 dark:text-stone-600">Lives.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end gap-12 pb-4">
            <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5, duration: 1 }}
               className="space-y-6"
            >
              <p className="text-lg md:text-xl font-light text-stone-600 dark:text-stone-400 leading-relaxed max-w-md">
                {studioData.description}
              </p>
              <div className="w-12 h-[1px] bg-stone-900 dark:bg-stone-100" />
              <Link href="/projects" className="inline-block text-sm font-bold uppercase tracking-widest hover:underline decoration-1 underline-offset-4">
                 Explore Works
              </Link>
            </motion.div>
          </div>

        </div>

        {/* Floating Abstract Element */}
        <motion.div 
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="absolute top-[20%] right-[10%] w-[30vw] h-[40vw] bg-stone-200 dark:bg-stone-800 rounded-full blur-[100px] -z-10 opacity-60 dark:opacity-30 mix-blend-multiply dark:mix-blend-screen pointer-events-none"
        />
      </section>

      {/* Philosophy Statement */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto w-full">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 py-24 border-t border-stone-200 dark:border-stone-800">
            <AnimatedSection>
               <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-8">Philosophy</h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
               <p className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight">
                  &quot;{studioData.philosophy}&quot;
               </p>
            </AnimatedSection>
         </div>
      </section>

      {/* Featured Projects */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto w-full">
        <div className="flex justify-between items-end mb-16">
          <AnimatedSection>
            <h2 className="text-[10vw] lg:text-[8vw] leading-none font-serif text-stone-900 dark:text-stone-100">
              Selected<br/><span className="italic font-light text-stone-400">Works</span>
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-x-12 gap-y-24">
           {studioData.projects.slice(0, 4).map((project, index) => (
             <div key={project.id} className={index % 2 === 1 ? "md:mt-32" : ""}>
               <AnimatedSection delay={index * 0.1}>
                 <ProjectCard project={project} />
               </AnimatedSection>
             </div>
           ))}
        </div>

        <div className="mt-32 text-center">
           <Link href="/projects" className="inline-flex items-center gap-4 px-8 py-4 border border-stone-300 dark:border-stone-700 rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
              <span className="text-sm font-bold uppercase tracking-widest">View All Projects</span>
           </Link>
        </div>
      </section>

      {/* Services List - Minimal */}
      <section className="px-6 md:px-12 max-w-[1920px] mx-auto w-full py-24 border-t border-stone-200 dark:border-stone-800">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
               <h3 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-8">Our Expertise</h3>
            </div>
            <div className="lg:col-span-8">
               <div className="space-y-8">
                  {studioData.services.map((service, i) => (
                     <AnimatedSection key={service} delay={i * 0.05}>
                        <div className="group flex items-center justify-between py-6 border-b border-stone-200 dark:border-stone-800 hover:border-black dark:hover:border-white transition-colors cursor-default">
                           <span className="text-2xl md:text-4xl font-light group-hover:italic transition-all duration-300">{service}</span>
                           <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xl">↗</span>
                        </div>
                     </AnimatedSection>
                  ))}
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
